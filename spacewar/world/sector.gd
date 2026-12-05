extends Node3D

const STAR_MAP := preload("res://world/art/stars.png")
const SURFACES := [
	preload("res://world/art/pelagic.png"),
	preload("res://world/art/amber.png"),
	preload("res://world/art/glacial.png"),
]
const ATMOSPHERES := [Color("#50beff"), Color("#ffc066"), Color("#c6b0ff")]
const PLANET_CENTRES := [
	Vector3(2080, 890, -6450), Vector3(-2540, 600, -6900), Vector3(1760, -980, -6100)
]

var _rng := RandomNumberGenerator.new()
var _materials := {}
var _sector_index := 0


func build(sector_index: int) -> void:
	for child in get_children():
		remove_child(child)
		child.queue_free()
	_sector_index = posmod(sector_index, SURFACES.size())
	_rng.seed = 731849 + _sector_index * 479
	_make_sky()
	_make_planets()
	_make_belt()


func _make_sky() -> void:
	var sky_material := PanoramaSkyMaterial.new()
	sky_material.panorama = STAR_MAP
	var sky := Sky.new()
	sky.sky_material = sky_material
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("#bac9ef")
	env.ambient_light_energy = 0.46
	env.reflected_light_source = Environment.REFLECTION_SOURCE_DISABLED
	var world_environment := WorldEnvironment.new()
	world_environment.environment = env
	add_child(world_environment)

	var sunlight := DirectionalLight3D.new()
	sunlight.light_color = Color("#ffe6ce")
	sunlight.light_energy = 1.28
	add_child(sunlight)
	sunlight.look_at_from_position(Vector3(-3, 2, -1), Vector3.ZERO, Vector3.UP)
	var fill := DirectionalLight3D.new()
	fill.light_color = Color("#83acef")
	fill.light_energy = 0.28
	add_child(fill)
	fill.look_at_from_position(Vector3(2, 1, 3), Vector3.ZERO, Vector3.UP)


func _make_planets() -> void:
	var radius: float = [1640.0, 1440.0, 1590.0][_sector_index]
	var surface := StandardMaterial3D.new()
	surface.albedo_texture = SURFACES[_sector_index]
	surface.roughness = 0.95
	var planet := _sphere(self, radius, surface, PLANET_CENTRES[_sector_index])
	planet.rotation_degrees = Vector3(3, 65 * _sector_index, -12 + 9 * _sector_index)
	_sphere(planet, radius * 1.012, _atmosphere(ATMOSPHERES[_sector_index]), Vector3.ZERO)
	if _sector_index == 1:
		var ring_plane := Node3D.new()
		planet.add_child(ring_plane)
		ring_plane.rotation_degrees = Vector3(-12, 5, 14)
		for band in [[1.26, 1.34, "#826248"], [1.36, 1.57, "#bd9974"],
				[1.60, 1.66, "#d4bba5"], [1.72, 1.93, "#ad8e78"],
				[1.96, 2.00, "#d9b795"]]:
			_annulus(ring_plane, radius * band[0], radius * band[1], Color(band[2]))

	var moon_surface := StandardMaterial3D.new()
	moon_surface.albedo_texture = SURFACES[2 if _sector_index != 2 else 0]
	moon_surface.albedo_color = Color("#c3b9b4")
	var moon := _sphere(self, 335, moon_surface, Vector3(-870, 540, -3600))
	moon.rotation_degrees = Vector3(40, 93, -32)
	if _sector_index == 2:
		_sphere(self, 140, moon_surface, Vector3(-1380, 1000, -4200))
	var sun_point := Vector3(-3240, 1520, -5300)
	var star := _sphere(self, 130, _material(Color("#fff5d6"), true), sun_point)
	var corona := QuadMesh.new()
	corona.size = Vector2.ONE * 1010
	var shader := Shader.new()
	shader.code = """
shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never;
void vertex() {
	MODELVIEW_MATRIX = VIEW_MATRIX * mat4(INV_VIEW_MATRIX[0], INV_VIEW_MATRIX[1],
		INV_VIEW_MATRIX[2], MODEL_MATRIX[3]);
}
void fragment() {
	float r = length(UV * 2.0 - 1.0);
	ALBEDO = vec3(1.0, 0.56, 0.22);
	ALPHA = exp(-6.5 * r) * (1.0 - smoothstep(0.55, 1.0, r));
}"""
	var halo := ShaderMaterial.new()
	halo.shader = shader
	_mesh(star, corona, halo, Vector3.ZERO)


func _atmosphere(tint: Color) -> ShaderMaterial:
	var shader := Shader.new()
	shader.code = """
shader_type spatial;
render_mode unshaded, blend_add, depth_draw_never;
uniform vec4 tint : source_color;
void fragment() {
	float edge = pow(1.0 - clamp(dot(normalize(NORMAL), normalize(VIEW)), 0.0, 1.0), 4.0);
	ALBEDO = tint.rgb;
	ALPHA = edge * 0.64;
}"""
	var material := ShaderMaterial.new()
	material.shader = shader
	material.set_shader_parameter("tint", tint)
	return material


func _annulus(parent: Node3D, inner: float, outer: float, tint: Color) -> void:
	var surface := SurfaceTool.new()
	surface.begin(Mesh.PRIMITIVE_TRIANGLES)
	var segments := 96
	for i in range(segments):
		var start := Vector3(cos(TAU * i / segments), 0, sin(TAU * i / segments))
		var end := Vector3(cos(TAU * (i + 1) / segments), 0, sin(TAU * (i + 1) / segments))
		for corner in [start * inner, start * outer, end * outer,
				start * inner, end * outer, end * inner]:
			surface.set_normal(Vector3.UP)
			surface.add_vertex(corner)
	var material := StandardMaterial3D.new()
	material.albedo_color = tint
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	_mesh(parent, surface.commit(), material, Vector3.ZERO)


func _make_belt() -> void:
	# Every rock family is drawn as one batch. Gameplay bodies use a small
	# sphere just inside the faceted surface so gaps between rocks remain fair.
	var tints := [Color("#746967"), Color("#536476"), Color("#968575")]
	for family in range(tints.size()):
		var count := 46
		var batch := MultiMesh.new()
		batch.transform_format = MultiMesh.TRANSFORM_3D
		batch.mesh = _rock_mesh(tints[family])
		batch.instance_count = count
		for i in range(count):
			var depth := _rng.randf_range(40, 1900)
			var angle := _rng.randf_range(0, TAU)
			var distance := _rng.randf_range(36, 250)
			var pos := Vector3(cos(angle) * distance, sin(angle) * distance, -depth)
			var size := _rng.randf_range(2.8, minf(distance * 0.32, 12.0))
			var axis := Vector3(_rng.randf(), _rng.randf(), _rng.randf()).normalized()
			var basis := Basis(axis, _rng.randf_range(0, TAU)).scaled(Vector3.ONE * size)
			batch.set_instance_transform(i, Transform3D(basis, pos))
			var body := StaticBody3D.new()
			body.collision_layer = 1
			body.collision_mask = 0
			body.position = pos
			add_child(body)
			var collider := CollisionShape3D.new()
			var shape := SphereShape3D.new()
			shape.radius = size * 0.85
			collider.shape = shape
			body.add_child(collider)
		var field := MultiMeshInstance3D.new()
		field.multimesh = batch
		field.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(field)


func _rock_mesh(tint: Color) -> ArrayMesh:
	var points := PackedVector3Array()
	var latitudes := 5
	var meridians := 8
	for j in range(1, latitudes):
		var latitude := PI * j / latitudes
		for i in range(meridians):
			var angle := TAU * (i + (0.45 if j % 2 == 0 else 0.0)) / meridians
			var vertex := Vector3(cos(angle) * sin(latitude), cos(latitude),
					sin(angle) * sin(latitude))
			points.append(vertex * _rng.randf_range(0.85, 1.26) * Vector3(1, 0.81, 0.94))
	var surface := SurfaceTool.new()
	surface.begin(Mesh.PRIMITIVE_TRIANGLES)
	for i in range(meridians):
		var next := (i + 1) % meridians
		_rock_face(surface, Vector3.UP * 0.93, points[i], points[next], tint)
		for j in range(latitudes - 2):
			var top := j * meridians
			var bottom := top + meridians
			_rock_face(surface, points[top + i], points[bottom + i], points[bottom + next], tint)
			_rock_face(surface, points[top + i], points[bottom + next], points[top + next], tint)
		var last := (latitudes - 2) * meridians
		_rock_face(surface, points[last + i], Vector3.DOWN * 0.81, points[last + next], tint)
	var material := StandardMaterial3D.new()
	material.vertex_color_use_as_albedo = true
	material.roughness = 1.0
	surface.set_material(material)
	return surface.commit()


func _rock_face(surface: SurfaceTool, a: Vector3, b: Vector3, c: Vector3, tint: Color) -> void:
	var normal := (b - a).cross(c - a).normalized()
	if normal.dot(a + b + c) < 0:
		normal = -normal
	else:
		var swap := b
		b = c
		c = swap
	var shade := tint.darkened(_rng.randf_range(0.01, 0.23))
	for corner in [a, b, c]:
		surface.set_normal(normal)
		surface.set_color(shade)
		surface.add_vertex(corner)


func make_marker(prop_type: String, where: Vector3) -> Node3D:
	var marker := Node3D.new()
	marker.name = prop_type.capitalize()
	marker.position = where
	add_child(marker)
	match prop_type:
		"relay":
			_relay(marker)
		"dock":
			_dock(marker)
		"convoy":
			_convoy(marker)
		_:
			_gate(marker, 8.5, Color("#7ef4df"))
	return marker


func _gate(parent: Node3D, radius: float, tint: Color) -> void:
	var torus := TorusMesh.new()
	torus.inner_radius = radius - 0.14
	torus.outer_radius = radius + 0.14
	torus.rings = 48
	torus.ring_segments = 6
	var gate := _mesh(parent, torus, _material(tint, true), Vector3.ZERO)
	gate.rotation.x = PI / 2.0
	for i in range(4):
		var angle := TAU * i / 4 + PI / 4
		var clamp_pos := Vector3(cos(angle), sin(angle), 0) * radius
		var clamp_mesh := _box(parent, Vector3(2.1, 0.8, 1.25),
				Color("#c9d2c8"), clamp_pos)
		clamp_mesh.rotation.z = angle


func _dock(parent: Node3D) -> void:
	_gate(parent, 13.0, Color("#ffcc70"))
	for side in [-1, 1]:
		_box(parent, Vector3(4.5, 8, 5.5), Color("#8593a6"), Vector3(side * 15.2, 0, 0))
		for i in range(3):
			_box(parent, Vector3(2.3, 0.28, 0.32), Color("#ffbd58"),
					Vector3(side * 15.2, i * 1.7 - 1.7, 2.84), true)
		_box(parent, Vector3(2.0, 17, 2.8), Color("#768291"), Vector3(side * 18.4, -6, 0))
	_box(parent, Vector3(39, 3.2, 5.0), Color("#677689"), Vector3(0, -16.0, 0))
	_box(parent, Vector3(14, 1.8, 3.2), Color("#d8bd91"), Vector3(0, -18.5, 0))


func _relay(parent: Node3D) -> void:
	_box(parent, Vector3(4.4, 4.6, 4.8), Color("#aab1ba"), Vector3.ZERO)
	_box(parent, Vector3(26, 0.48, 0.6), Color("#c0a176"), Vector3.ZERO)
	for side in [-1, 1]:
		for i in range(3):
			var x: float = side * (4.9 + 3.3 * i)
			_box(parent, Vector3(3.05, 0.30, 5.5), Color("#487497"), Vector3(x, 0, 0))
			_box(parent, Vector3(0.12, 0.36, 5.6), Color("#b4ced6"), Vector3(x, 0, 0))
	var dish := CylinderMesh.new()
	dish.top_radius = 4.1
	dish.bottom_radius = 0.7
	dish.height = 1.8
	dish.radial_segments = 16
	var antenna := _mesh(parent, dish, _material(Color("#ded5b8")), Vector3(0, 4, 0))
	antenna.rotation.x = 0.6
	_box(antenna, Vector3(0.33, 2.8, 0.33), Color("#dcccc3"), Vector3(0, 1.4, 0))
	_sphere(antenna, 0.48, _material(Color("#77fff2"), true), Vector3(0, 3.0, 0))


func _convoy(parent: Node3D) -> void:
	_box(parent, Vector3(3.1, 2.2, 14), Color("#8e9596"), Vector3.ZERO)
	for side in [-1, 1]:
		for i in range(3):
			var p := Vector3(side * 2.0, 0, i * 3.0 - 2.5)
			_box(parent, Vector3(2.35, 2.8, 2.7), Color("#c48b53"), p)
			_box(parent, Vector3(2.44, 2.88, 0.20), Color("#657184"), p)
		_box(parent, Vector3(1.45, 1.3, 2.0), Color("#68778e"), Vector3(side * 1.1, 0, 6))
		_box(parent, Vector3(1.0, 0.74, 0.15), Color("#78e5ff"), Vector3(side * 1.1, 0, 7.08), true)
	_box(parent, Vector3(2.7, 1.8, 2.3), Color("#b1c3c3"), Vector3(0, 1, -5.1))
	_box(parent, Vector3(2.3, 0.55, 0.22), Color("#85c6d9"), Vector3(0, 1.4, -6.3), true)


func _material(tint: Color, emissive: bool = false) -> StandardMaterial3D:
	var key := tint.to_html() + str(emissive)
	if _materials.has(key):
		return _materials[key]
	var material := StandardMaterial3D.new()
	material.albedo_color = tint
	material.roughness = 0.85
	if emissive:
		material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_materials[key] = material
	return material


func _sphere(parent: Node3D, radius: float, material: Material, where: Vector3) -> MeshInstance3D:
	var sphere := SphereMesh.new()
	sphere.radius = radius
	sphere.height = radius * 2
	sphere.radial_segments = 64 if radius > 50 else 12
	sphere.rings = 32 if radius > 50 else 6
	return _mesh(parent, sphere, material, where)


func _box(parent: Node3D, size: Vector3, tint: Color, where: Vector3,
		emissive: bool = false) -> MeshInstance3D:
	var box := BoxMesh.new()
	box.size = size
	return _mesh(parent, box, _material(tint, emissive), where)


func _mesh(parent: Node3D, geometry: Mesh, material: Material, where: Vector3) -> MeshInstance3D:
	var instance := MeshInstance3D.new()
	instance.mesh = geometry
	instance.material_override = material
	instance.position = where
	instance.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(instance)
	return instance
