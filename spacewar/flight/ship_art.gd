extends RefCounted

# Each section describes a faceted cross-section (depth, width, height, lift).
static func _hull(parent: Node3D, sections: Array, material: Material, offset := Vector3.ZERO) -> MeshInstance3D:
	var surface := SurfaceTool.new()
	surface.begin(Mesh.PRIMITIVE_TRIANGLES)
	var previous := PackedVector3Array()
	var first := PackedVector3Array()
	for section: Vector4 in sections:
		var ring := PackedVector3Array()
		for cross_section: Vector2 in [Vector2(-0.55, 1), Vector2(0.55, 1), Vector2(1, 0), Vector2(0.55, -1), Vector2(-0.55, -1), Vector2(-1, 0)]:
			ring.append(Vector3(cross_section.x * section.y, cross_section.y * section.z + section.w, section.x))
		if previous.is_empty():
			first = ring
		else:
			for i in range(6):
				var j := (i + 1) % 6
				for point: Vector3 in [previous[i], ring[j], ring[i], previous[i], previous[j], ring[j]]:
					surface.add_vertex(point)
		previous = ring
	for i in range(1, 5):
		for point: Vector3 in [first[0], first[i + 1], first[i], previous[0], previous[i], previous[i + 1]]:
			surface.add_vertex(point)
	surface.generate_normals()
	var part := MeshInstance3D.new()
	part.mesh = surface.commit()
	part.material_override = material
	part.position = offset
	parent.add_child(part)
	return part

static func _paint(color: Color, lit := false) -> StandardMaterial3D:
	var mat := StandardMaterial3D.new()
	mat.albedo_color = color
	mat.roughness = 0.47
	mat.metallic = 0.32
	if lit:
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	return mat

static func build(enemy: bool) -> Node3D:
	var ship := Node3D.new()
	var armor := _paint(Color("be5551") if enemy else Color("d4dce2"))
	var underbody := _paint(Color("45292f") if enemy else Color("354353"))
	var markings := _paint(Color("ffca6b") if enemy else Color("e28039"))
	var light := _paint(Color("ff694f") if enemy else Color("68e6ff"), true)
	var cockpit := _paint(Color("ffc89a") if enemy else Color("426d80"))
	_hull(ship, [Vector4(-3, 0.04, 0.03, 0), Vector4(-0.7, 0.6, 0.43, 0.04), Vector4(1.5, 0.75, 0.38, 0), Vector4(2, 0.03, 0.04, 0)], armor)
	_hull(ship, [Vector4(-1.9, 0.01, 0.02, 0.22), Vector4(-0.4, 0.42, 0.32, 0.38), Vector4(0.3, 0.31, 0.18, 0.38), Vector4(0.55, 0.02, 0.03, 0.26)], cockpit)
	for side: float in [-1.0, 1.0]:
		var wing := _hull(ship, [Vector4(-1.6, 0.1, 0.06, 0), Vector4(0.65, 1.08, 0.14, 0), Vector4(1.25, 0.86, 0.13, 0), Vector4(1.5, 0.05, 0.02, 0)], armor, Vector3(1.18 * side, -0.06, 0.0))
		wing.rotation.y = side * (0.49 if not enemy else -0.42)
		_hull(wing, [Vector4(-0.8, 0.01, 0.01, 0.09), Vector4(0.6, 0.12, 0.02, 0.15), Vector4(1.12, 0.14, 0.02, 0.15)], markings)
		var pod := _hull(ship, [Vector4(-1.05, 0.06, 0.06, 0), Vector4(-0.15, 0.34, 0.31, 0), Vector4(1.72, 0.34, 0.31, 0), Vector4(1.82, 0.29, 0.28, 0)], underbody, Vector3(0.82 * side, 0, 0.2))
		_hull(pod, [Vector4(1.7, 0.21, 0.21, 0), Vector4(1.9, 0.22, 0.22, 0), Vector4(2.22, 0.02, 0.02, 0)], light)
		var fin := _hull(pod, [Vector4(0, 0.03, 0.03, 0.25), Vector4(1.2, 0.07, 0.45, 0.5), Vector4(1.55, 0.04, 0.28, 0.45)], markings)
		fin.rotation.z = -0.32 * side
	return ship
