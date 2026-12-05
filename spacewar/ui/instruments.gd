extends Control

const WHITE := Color("#e7f3f4")
const AQUA := Color("#85ecda")
const MUTED := Color("#afc8d0")
const GOLD := Color("#f6bc73")
const INK := Color(0.022, 0.052, 0.077, 0.88)

var flying := false
var touch_mode := false
var mission := ""
var objective := ""
var shields := 100.0
var hull := 100.0
var speed := 0.0
var distance := -1.0
var defense := -1.0
var target := Vector2(-9999, -9999)
var stick := Vector2.ZERO
var shoot := false
var boost := false
var face: Font = ThemeDB.fallback_font

func joystick() -> Vector2:
	return Vector2(105, size.y - 97)

func fire_button() -> Vector2:
	return Vector2(size.x - 91, size.y - 95)

func boost_button() -> Vector2:
	return Vector2(size.x - 208, size.y - 73)

func _label(at: Vector2, value: String, height: int, color := WHITE, width := -1.0, align := HORIZONTAL_ALIGNMENT_LEFT) -> void:
	draw_string(face, at, value, align, width, height, color)

func _draw() -> void:
	if size.x < 1.0:
		return
	if not flying:
		# Leave the right side transparent so the active sector is visible behind the menu.
		var solid := Color(0.016, 0.034, 0.055, 0.97)
		var clear := Color(solid.r, solid.g, solid.b, 0.0)
		var split := minf(490.0, size.x * 0.52)
		draw_rect(Rect2(0, 0, split, size.y), solid)
		draw_polygon(PackedVector2Array([Vector2(split, 0), Vector2(size.x, 0), size, Vector2(split, size.y)]), PackedColorArray([solid, clear, clear, solid]))
		var symbol := Vector2(47, 37)
		draw_polyline(PackedVector2Array([symbol + Vector2(-13, 7), symbol + Vector2(0, -9), symbol + Vector2(13, 7), symbol + Vector2(0, 2), symbol + Vector2(-13, 7)]), AQUA, 2.0, true)
		draw_line(Vector2(35, size.y-31), Vector2(90, size.y-31), AQUA, 2)
		draw_line(Vector2(90, size.y-31), Vector2(size.x-35, size.y-31), Color(0.62, 0.83, 0.87, 0.23), 1)
		return
	_draw_status()
	_draw_target()
	_draw_reticle()
	if touch_mode:
		_draw_controls()
	else:
		_label(Vector2(26, size.y - 25), "WASD  Steer     •     Space  Fire     •     Shift  Boost", 14, WHITE)

func _draw_status() -> void:
	# The telemetry panels flank the crosshair so the center stays clear during a turn.
	var panel := Rect2(19, 17, 355, 103 if defense >= 0 else 81)
	draw_rect(panel, INK)
	draw_rect(Rect2(panel.position, Vector2(3, panel.size.y)), AQUA)
	_label(Vector2(34, 41), mission.to_upper(), 15, AQUA, 331)
	var lines := PackedStringArray()
	var words := objective.split(" ", false)
	var line := ""
	for word in words:
		var candidate := word if line.is_empty() else line + " " + word
		if face.get_string_size(candidate, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x > 328 and not line.is_empty():
			lines.append(line)
			line = word
		else:
			line = candidate
	lines.append(line)
	for i in range(mini(2, lines.size())):
		_label(Vector2(34, 64 + 19 * i), lines[i], 15, WHITE, 328)
	if defense >= 0:
		_label(Vector2(34, 109), "PROTECTED TARGET", 11, MUTED)
		_meter(Vector2(164, 100), 125, defense, GOLD)
		_label(Vector2(298, 109), "%d%%" % roundi(defense), 12, WHITE)
	var x := size.x - 248
	draw_rect(Rect2(x, 17, 172, 94), INK)
	_label(Vector2(x + 12, 39), "SHIELD", 12, MUTED)
	_meter(Vector2(x + 70, 31), 88, shields, AQUA)
	_label(Vector2(x + 12, 62), "HULL", 12, MUTED)
	_meter(Vector2(x + 70, 54), 88, hull, GOLD)
	_label(Vector2(x + 12, 92), "%d m/s" % roundi(speed), 20, WHITE)

func _meter(pos: Vector2, length: float, amount: float, color: Color) -> void:
	draw_rect(Rect2(pos, Vector2(length, 7)), Color("#2d434e"))
	draw_rect(Rect2(pos, Vector2(length * clampf(amount / 100.0, 0, 1), 7)), color)

func _draw_target() -> void:
	if target == Vector2(-9999, -9999):
		return
	var low := Vector2(49, 137)
	var high := size - Vector2(49, 144)
	var p := target.clamp(low, high)
	var delta := target - p
	if delta.length() > 2.0:
		var direction := delta.normalized()
		var side := direction.orthogonal()
		draw_colored_polygon(PackedVector2Array([p + direction * 11, p - direction * 6 + side * 6, p - direction * 6 - side * 6]), GOLD)
	else:
		draw_polyline(PackedVector2Array([p + Vector2(0, -11), p + Vector2(8, 0), p + Vector2(0, 11), p + Vector2(-8, 0), p + Vector2(0, -11)]), GOLD, 1.7, true)
	if distance >= 0:
		var units := "%.1f km" % (distance / 1000.0) if distance >= 1000 else "%d m" % roundi(distance)
		_label(Vector2(p.x - 44, p.y + 30), units, 14, GOLD, 88, HORIZONTAL_ALIGNMENT_CENTER)

func _draw_reticle() -> void:
	var center := size * 0.5
	var color := Color(0.82, 0.99, 0.96, 0.85)
	draw_arc(center, 12, -0.63, 0.63, 12, color, 1.6, true)
	draw_arc(center, 12, PI - 0.63, PI + 0.63, 12, color, 1.6, true)
	draw_circle(center, 1.6, color)
	draw_line(center + Vector2(0, 10), center + Vector2(0, 15), color, 1.6)

func _draw_controls() -> void:
	var base := joystick()
	var ring := Color(0.65, 0.89, 0.91, 0.56)
	draw_circle(base, 58, INK)
	draw_arc(base, 58, 0, TAU, 72, ring, 1.7, true)
	for i in range(4):
		var direction := Vector2.RIGHT.rotated(i * PI * 0.5)
		draw_line(base + direction * 46, base + direction * 53, ring, 2)
	draw_circle(base + stick * 41, 17, Color(0.55, 0.94, 0.85, 0.5))
	_round_button(fire_button(), 47, "FIRE", shoot, AQUA)
	_round_button(boost_button(), 34, "BOOST", boost, GOLD)

func _round_button(center: Vector2, radius: float, caption: String, active: bool, color: Color) -> void:
	draw_circle(center, radius, Color(color.r * 0.4, color.g * 0.4, color.b * 0.4, 0.94) if active else INK)
	draw_arc(center, radius, 0, TAU, 64, color, 2, true)
	draw_arc(center, radius - 5, -2.58, -0.55, 22, Color(color, 0.52), 1, true)
	_label(Vector2(center.x - radius, center.y + 6), caption, 15, color, 2.0 * radius, HORIZONTAL_ALIGNMENT_CENTER)
