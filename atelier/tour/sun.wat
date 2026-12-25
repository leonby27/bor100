;; One ray starts at the floor. For each solid wall box, intersect the three
;; intervals of heights for which the ray lies inside the box. Units are cm.
(module
 (memory (export "memory") 1)
 (func (export "lit") (param $x f64) (param $z f64) (param $ix f64) (param $iz f64) (param $end i32) (result i32)
  (local $i i32) (local $a f64) (local $b f64) (local $c f64) (local $d f64)
  (block $done (loop $box
   (br_if $done (i32.ge_u (local.get $i) (local.get $end)))
   (local.set $a (f64.mul (local.get $ix) (f64.sub (f64.load (local.get $i)) (local.get $x))))
   (local.set $b (f64.mul (local.get $ix) (f64.sub (f64.load offset=8 (local.get $i)) (local.get $x))))
   (local.set $c (f64.mul (local.get $iz) (f64.sub (f64.load offset=16 (local.get $i)) (local.get $z))))
   (local.set $d (f64.mul (local.get $iz) (f64.sub (f64.load offset=24 (local.get $i)) (local.get $z))))
   (if (f64.le
    (f64.max (f64.load offset=32 (local.get $i)) (f64.max (f64.min (local.get $a) (local.get $b)) (f64.min (local.get $c) (local.get $d))))
    (f64.min (f64.load offset=40 (local.get $i)) (f64.min (f64.max (local.get $a) (local.get $b)) (f64.max (local.get $c) (local.get $d)))))
    (then (return (i32.const 0))))
   (local.set $i (i32.add (local.get $i) (i32.const 48)))
   (br $box)))
  (i32.const 1)))
