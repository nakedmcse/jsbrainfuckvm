const BrainfuckVM = require('./jsbrainfuckvm.js');

describe('BrainfuckVM', () => {
    test('Hello World No Comments', () => {
        // Given
        const vm = new BrainfuckVM(
            "++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.output).toEqual("Hello World!\n");
    })
})