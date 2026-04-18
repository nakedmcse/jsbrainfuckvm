const BrainfuckVM = require('./jsbrainfuckvm.js');

describe('BrainfuckVM', () => {
    test('DP Increment', () => {
        // Given
        const vm = new BrainfuckVM(
            ">",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.dp).toEqual(1);
    });

    test('DP Decrement', () => {
        // Given
        const vm = new BrainfuckVM(
            "<",
            30
        );
        // When
        vm.dp = 2;
        vm.execute();
        // Then
        expect(vm.dp).toEqual(1);
    });

    test('Data Increment', () => {
        // Given
        const vm = new BrainfuckVM(
            "+",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.data[0]).toEqual(1);
    });

    test('Data Decrement', () => {
        // Given
        const vm = new BrainfuckVM(
            "-",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.data[0]).toEqual(255);
    });

    test('Output character', () => {
        // Given
        const vm = new BrainfuckVM(
            ".",
            30
        );
        // When
        vm.data[0] = 'a'.charCodeAt(0);
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.output).toEqual('a');
    });

    test('Input character', () => {
        // Given
        const vm = new BrainfuckVM(
            ",",
            30
        );
        // When
        vm.input = 'abc';
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.input).toEqual('bc');
        expect(vm.data[0]).toEqual("a".charCodeAt(0));
    });

    test('Brace skip', () => {
        // Given
        const vm = new BrainfuckVM(
            "[+++++]",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.pc).toEqual(7);
        expect(vm.data[0]).toEqual(0);
    });

    test('Brace execute', () => {
        // Given
        const vm = new BrainfuckVM(
            "++[>+++++<-]",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.dp).toEqual(0);
        expect(vm.data[1]).toEqual(10);
        expect(vm.data[0]).toEqual(0);
    });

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
    });

    test('Hello World With Comments', () => {
        // Given
        const vm = new BrainfuckVM(
            "[This opening comment should be ignored]++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.",
            30
        );
        // When
        vm.execute();
        // Then
        expect(vm.output).toEqual("Hello World!\n");
    });
})