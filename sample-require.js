// CJS style import
const BrainfuckVM = require("./jsbrainfuckvm.js");

const vm = new BrainfuckVM(
    "++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.",
    30
);

vm.execute();

console.log(vm.output);