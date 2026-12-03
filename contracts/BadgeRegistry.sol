// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/// @title BadgeRegistry — achievement badges for VS screen & profile
contract BadgeRegistry is Ownable {
    enum BadgeType {
        FirstWin,       // 0
        WinStreak3,     // 1
        WinStreak5,     // 2
        TournamentChamp,// 3
        TrackCreator,   // 4
        ShellMaster,    // 5 — hit 10 shells
        SpeedDemon,     // 6
        Veteran         // 7 — 25 races
    }

    struct Badge {
        BadgeType badgeType;
        string name;
        string description;
        uint256 earnedAt;
    }

    mapping(address => mapping(uint8 => bool)) public hasBadge;
    mapping(address => Badge[]) private _badges;
    mapping(address => uint256) public shellHits;
    mapping(address => uint256) public currentStreak;

    event BadgeEarned(address indexed player, uint8 badgeType, string name);

    constructor() Ownable(msg.sender) {}

    function badgeCount(address player) external view returns (uint256) {
        return _badges[player].length;
    }

    function getBadges(address player) external view returns (Badge[] memory) {
        return _badges[player];
    }

    function _award(address player, BadgeType btype, string memory name, string memory desc) internal {
        uint8 id = uint8(btype);
        if (hasBadge[player][id]) return;
        hasBadge[player][id] = true;
        _badges[player].push(Badge({
            badgeType: btype,
            name: name,
            description: desc,
            earnedAt: block.timestamp
        }));
        emit BadgeEarned(player, id, name);
    }

    /// @notice Call after a race win
    function onRaceWin(address winner, uint256 winsTotal) external {
        currentStreak[winner] += 1;
        if (winsTotal == 1 || !hasBadge[winner][uint8(BadgeType.FirstWin)]) {
            _award(winner, BadgeType.FirstWin, "First Blood", "Won your first race");
        }
        if (currentStreak[winner] >= 3) {
            _award(winner, BadgeType.WinStreak3, "On Fire", "3-win streak");
        }
        if (currentStreak[winner] >= 5) {
            _award(winner, BadgeType.WinStreak5, "Unstoppable", "5-win streak");
        }
    }

    function onRaceLoss(address player) external {
        currentStreak[player] = 0;
    }

    function onTournamentWin(address champ) external {
        _award(champ, BadgeType.TournamentChamp, "Champion", "Won a tournament");
    }

    function onTrackCreated(address creator) external {
        _award(creator, BadgeType.TrackCreator, "Architect", "Published a track");
    }

    function onShellHit(address player) external {
        shellHits[player] += 1;
        if (shellHits[player] >= 10) {
            _award(player, BadgeType.ShellMaster, "Shell Master", "Landed 10 red shells");
        }
    }

    function onRacePlayed(address player, uint256 racesTotal) external {
        if (racesTotal >= 25) {
            _award(player, BadgeType.Veteran, "Veteran", "Completed 25 races");
        }
    }

    /// @notice Demo: owner grants any badge
    function grantBadge(address player, uint8 badgeType, string calldata name, string calldata desc) external onlyOwner {
        _award(player, BadgeType(badgeType), name, desc);
    }
}
