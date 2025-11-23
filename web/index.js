"use strict";

var memInterface = new odin.WasmMemoryInterface();

(async () => {
	const extern_functions = {
		print_log: (ptr, len) => {
			const buffer = memInterface.memory.buffer;
			const encodedStringBuffer = new Uint8Array(buffer, ptr, len);
			const result = (new TextDecoder()).decode(encodedStringBuffer);
			console.log(result);
		},
	};

	await odin.runWasm("main.wasm", null, { extern_functions }, memInterface);
	const exports = memInterface.exports;

	const sum = exports.add_two_numbers(35,34);
	console.log(sum);
})();
