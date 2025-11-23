package main

import "core:slice"

foreign import lib "extern_functions"

foreign lib {
    print_log :: proc "contextless" (ptr : uintptr, len : int) ---
}

print_log_string :: proc(s : string) {
    ptr := uintptr(raw_data(s))
    len := len(s)
    print_log(ptr, len)
}

@(export)
add_two_numbers :: proc(a : int, b : int) -> int {
    print_log_string("from odin")
    return a + b
}
