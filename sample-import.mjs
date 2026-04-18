// ESM style import
import BrainfuckVM from "./jsbrainfuckvm.js";

const vm = new BrainfuckVM(
    "++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.",
    30
);

vm.execute();

console.log(vm.output);

const vm2 = new BrainfuckVM(
    ",>,>,>[<<<.>.>.>-]",
    10
);

vm2.input = "xyz";
vm2.data[3] = 5;
vm2.execute();

// xyz repeated 5 times
console.log(vm2.output);
