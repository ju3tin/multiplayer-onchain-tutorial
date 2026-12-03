// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/// @title TournamentRegistry — paid entry tournaments + leaderboard points
contract TournamentRegistry is Ownable {
    uint256 private _nextTournamentId;
    uint256 public platformFeeBps = 500; // 5%

    struct Tournament {
        string name;
        address organizer;
        uint256 trackId;
        uint256 entryFee;
        uint256 prizePool;
        uint256 startTime;
        uint256 endTime;
        bool active;
        bool settled;
        address[] entrants;
    }

    struct PlayerStats {
        uint256 points;
        uint256 wins;
        uint256 races;
        uint256 bestPlace; // 1 = best
    }

    mapping(uint256 => Tournament) public tournaments;
    mapping(uint256 => mapping(address => bool)) public entered;
    mapping(address => PlayerStats) public stats;
    address[] public rankedPlayers; // for leaderboard iteration (simplified)

    event TournamentCreated(uint256 indexed id, string name, uint256 entryFee, uint256 trackId);
    event Entered(uint256 indexed id, address indexed player, uint256 fee);
    event RaceResult(uint256 indexed tournamentId, address indexed winner, address[] players, uint256 pointsAwarded);
    event TournamentSettled(uint256 indexed id, address indexed topPlayer, uint256 payout);

    constructor() Ownable(msg.sender) {}

    function createTournament(
        string calldata name,
        uint256 trackId,
        uint256 entryFee,
        uint256 durationSeconds
    ) external returns (uint256 id) {
        require(bytes(name).length > 0, "Name required");
        require(durationSeconds >= 3600, "Min 1 hour");

        id = _nextTournamentId++;
        Tournament storage t = tournaments[id];
        t.name = name;
        t.organizer = msg.sender;
        t.trackId = trackId;
        t.entryFee = entryFee;
        t.startTime = block.timestamp;
        t.endTime = block.timestamp + durationSeconds;
        t.active = true;

        emit TournamentCreated(id, name, entryFee, trackId);
    }

    function enter(uint256 tournamentId) external payable {
        Tournament storage t = tournaments[tournamentId];
        require(t.active && !t.settled, "Closed");
        require(block.timestamp < t.endTime, "Ended");
        require(!entered[tournamentId][msg.sender], "Already entered");
        require(msg.value >= t.entryFee, "Fee too low");

        entered[tournamentId][msg.sender] = true;
        t.entrants.push(msg.sender);
        t.prizePool += msg.value;

        if (stats[msg.sender].races == 0 && stats[msg.sender].points == 0) {
            rankedPlayers.push(msg.sender);
        }

        emit Entered(tournamentId, msg.sender, msg.value);
    }

    /// @notice Record a race finish inside a tournament (organizer or anyone for demo)
    function submitTournamentRace(
        uint256 tournamentId,
        address[] calldata players,
        address winner
    ) external {
        Tournament storage t = tournaments[tournamentId];
        require(t.active && !t.settled, "Invalid tournament");
        require(players.length >= 2, "Need 2+ players");
        require(entered[tournamentId][winner], "Winner not entered");

        // points: winner 10, others 3 participation
        stats[winner].wins += 1;
        stats[winner].points += 10;
        stats[winner].races += 1;
        if (stats[winner].bestPlace == 0 || stats[winner].bestPlace > 1) {
            stats[winner].bestPlace = 1;
        }

        for (uint256 i = 0; i < players.length; i++) {
            if (players[i] != winner) {
                stats[players[i]].points += 3;
                stats[players[i]].races += 1;
            }
        }

        emit RaceResult(tournamentId, winner, players, 10);
    }

    function settle(uint256 tournamentId, address topPlayer) external {
        Tournament storage t = tournaments[tournamentId];
        require(block.timestamp >= t.endTime, "Not ended");
        require(!t.settled, "Already settled");
        require(msg.sender == t.organizer || msg.sender == owner(), "Unauthorized");
        require(entered[tournamentId][topPlayer], "Not entrant");

        t.settled = true;
        t.active = false;

        uint256 pool = t.prizePool;
        uint256 platformCut = (pool * platformFeeBps) / 10000;
        uint256 payout = pool - platformCut;

        if (payout > 0) {
            (bool ok, ) = topPlayer.call{value: payout}("");
            require(ok, "Payout failed");
        }

        emit TournamentSettled(tournamentId, topPlayer, payout);
    }

    function getTournament(uint256 id) external view returns (Tournament memory) {
        return tournaments[id];
    }

    function getEntrants(uint256 id) external view returns (address[] memory) {
        return tournaments[id].entrants;
    }

    function getStats(address player) external view returns (PlayerStats memory) {
        return stats[player];
    }

    function leaderboardLength() external view returns (uint256) {
        return rankedPlayers.length;
    }

    function getLeaderboardPlayer(uint256 index) external view returns (address, PlayerStats memory) {
        address p = rankedPlayers[index];
        return (p, stats[p]);
    }

    function totalTournaments() external view returns (uint256) {
        return _nextTournamentId;
    }

    function setPlatformFeeBps(uint256 bps) external onlyOwner {
        require(bps <= 2000, "Max 20%");
        platformFeeBps = bps;
    }

    function withdrawPlatform() external onlyOwner {
        (bool ok, ) = owner().call{value: address(this).balance}("");
        require(ok, "Failed");
    }
}
