# Drag reorder

A reorderable list should follow the pointer, keep neighbouring rows in place with layout springs, and still move from the keyboard.

Tasteful uses Motion for drag, inertia, and layout. Rows stay 32px capsules. Space grabs a focused row; arrow keys move it. Reduced motion snaps instead of springing.

Stock comparison: up/down buttons only, no drag, no layout motion.

Motion: https://github.com/motiondivision/motion (MIT).
