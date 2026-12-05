extends RefCounted

# Positions are sector-local metres. Every stage doubles as a retry checkpoint.
const MISSIONS := [
	{"name":"Moon Relay", "sector":0, "brief":"Restore the link to Pelagos Station.", "reward":"Relay restored. Shield capacity increased by 15.", "stages":[
		["waypoint", Vector3(0, 0, -210), "Fly through the departure ring"],
		["waypoint", Vector3(43, 35, -450), "Climb through the belt"],
		["relay", Vector3(10, 12, -720), "Protect the lunar relay", 2],
		["dock", Vector3(-36, -10, -960), "Approach the moon outpost"]
	]},
	{"name":"Amber Survey", "sector":1, "brief":"Chart three survey beacons near the ringed giant.", "reward":"Survey complete. The convoy corridor is open.", "stages":[
		["waypoint", Vector3(-24, 22, -320), "Scan the inner ring beacon"],
		["waypoint", Vector3(65, -37, -650), "Descend to the second beacon"],
		["intercept", Vector3(18, 8, -930), "Clear the survey corridor", 2],
		["dock", Vector3(-15, 32, -1240), "Deliver the survey to the observatory"]
	]},
	{"name":"Icebound Convoy", "sector":2, "brief":"Escort a civilian freighter through the ice belt.", "reward":"Freighter safe. Shield capacity increased by 15.", "stages":[
		["waypoint", Vector3(-16, 2, -260), "Rendezvous at the freight lane"],
		["convoy", Vector3(21, 8, -520), "Escort the moving freighter", 3],
		["dock", Vector3(15, -24, -1260), "Dock at the ice port"]
	]},
	{"name":"Break the Blockade", "sector":1, "brief":"Open an escape route through the blockade.", "reward":"Blockade broken. Home orbit is in range.", "stages":[
		["waypoint", Vector3(40, -32, -310), "Dive below the patrol line"],
		["intercept", Vector3(-28, 12, -595), "Break the interception wing", 3],
		["waypoint", Vector3(54, 42, -890), "Boost to the extraction gate"]
	]},
	{"name":"Last Light", "sector":0, "brief":"Hold the home station against the final assault.", "reward":"All five routes secured. The home fleet is clear to return.", "stages":[
		["waypoint", Vector3(15, 20, -290), "Enter the home perimeter"],
		["relay", Vector3(-21, 13, -580), "Defend the outer communications array", 2],
		["relay", Vector3(32, -18, -920), "Hold the station against the final wing", 3],
		["dock", Vector3(0, 8, -1280), "Return to the home dock"]
	]}
]
