// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/// @title TrackRegistry — user-submitted tracks with mint fee (monetization)
contract TrackRegistry is Ownable {
    uint256 public mintFee = 0.01 ether; // AVAX on Fuji
    uint256 public platformFeeBps = 1000; // 10% of entry fees to platform
    uint256 private _nextTrackId;

    struct Track {
        address creator;
        string name;
        string ipfsModelUri; // ipfs://...glb
        string ipfsImageUri;
        uint256 createdAt;
        bool active;
        uint256 timesPlayed;
        uint256 earnings; // creator share accumulated
    }

    mapping(uint256 => Track) public tracks;
    mapping(address => uint256[]) public creatorTracks;

    event TrackCreated(uint256 indexed trackId, address indexed creator, string name, string ipfsModelUri);
    event TrackPlayed(uint256 indexed trackId, address indexed player);
    event CreatorPaid(uint256 indexed trackId, address indexed creator, uint256 amount);
    event MintFeeUpdated(uint256 fee);

    constructor() Ownable(msg.sender) {}

    function createTrack(
        string calldata name,
        string calldata ipfsModelUri,
        string calldata ipfsImageUri
    ) external payable returns (uint256 trackId) {
        require(msg.value >= mintFee, "Insufficient mint fee");
        require(bytes(name).length > 0, "Name required");
        require(bytes(ipfsModelUri).length > 0, "Model URI required");

        trackId = _nextTrackId++;
        tracks[trackId] = Track({
            creator: msg.sender,
            name: name,
            ipfsModelUri: ipfsModelUri,
            ipfsImageUri: ipfsImageUri,
            createdAt: block.timestamp,
            active: true,
            timesPlayed: 0,
            earnings: 0
        });
        creatorTracks[msg.sender].push(trackId);

        // platform keeps mint fee
        emit TrackCreated(trackId, msg.sender, name, ipfsModelUri);
    }

    function recordPlay(uint256 trackId) external {
        require(tracks[trackId].active, "Track inactive");
        tracks[trackId].timesPlayed += 1;
        emit TrackPlayed(trackId, msg.sender);
    }

    /// @notice Credit creator share from tournament/race entry (called by TournamentRegistry)
    function creditCreator(uint256 trackId, uint256 amount) external {
        require(tracks[trackId].active, "Track inactive");
        tracks[trackId].earnings += amount;
    }

    function withdrawEarnings(uint256 trackId) external {
        Track storage t = tracks[trackId];
        require(msg.sender == t.creator, "Not creator");
        uint256 amount = t.earnings;
        require(amount > 0, "Nothing to withdraw");
        t.earnings = 0;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");
        emit CreatorPaid(trackId, msg.sender, amount);
    }

    function setMintFee(uint256 fee) external onlyOwner {
        mintFee = fee;
        emit MintFeeUpdated(fee);
    }

    function setActive(uint256 trackId, bool active) external {
        require(msg.sender == tracks[trackId].creator || msg.sender == owner(), "Unauthorized");
        tracks[trackId].active = active;
    }

    function getTrack(uint256 trackId) external view returns (Track memory) {
        return tracks[trackId];
    }

    function totalTracks() external view returns (uint256) {
        return _nextTrackId;
    }

    function withdrawPlatform() external onlyOwner {
        (bool ok, ) = owner().call{value: address(this).balance}("");
        require(ok, "Withdraw failed");
    }

    receive() external payable {}
}
