// JS Brainfuck VM
class BrainfuckTokenizer {
    static tokenIncrementDP = 0;
    static tokenDecrementDP = 1;
    static tokenIncrementData = 2;
    static tokenDecrementData = 3;
    static tokenOutputData = 4;
    static tokenInputData = 5;
    static tokenOpenBrace = 6;
    static tokenCloseBrace = 7;
    static tokenEof = 8;

    constructor(program) {
        this.program = program;
        this.loc = 0;
    }

    *tokens(start) {
        if (start !== undefined) this.loc = start;
        while (this.loc < this.program.length) {
            switch(this.program[this.loc]) {
                case '>':
                    yield [BrainfuckTokenizer.tokenIncrementDP,this.loc];
                    break;
                case '<':
                    yield [BrainfuckTokenizer.tokenDecrementDP,this.loc];
                    break;
                case '+':
                    yield [BrainfuckTokenizer.tokenIncrementData,this.loc];
                    break;
                case '-':
                    yield [BrainfuckTokenizer.tokenDecrementData,this.loc];
                    break;
                case '.':
                    yield [BrainfuckTokenizer.tokenOutputData,this.loc];
                    break;
                case ',':
                    yield [BrainfuckTokenizer.tokenInputData,this.loc];
                    break;
                case '[':
                    yield [BrainfuckTokenizer.tokenOpenBrace,this.loc];
                    break;
                case ']':
                    yield [BrainfuckTokenizer.tokenCloseBrace,this.loc];
                    break;
                default:
                    break;
            }
            this.loc++;
        }
        yield [BrainfuckTokenizer.tokenEof,this.loc];
    }
}

class BrainfuckVM {
    constructor(program, memorySize) {
        this.program = program;
        this.data = new Uint8Array(memorySize);
        this.output = "";
        this.input = "";
        this.pc = 0;
        this.dp = 0;
    }

    // Executor
    execute() {
        const returnStack = [];
        const t = new BrainfuckTokenizer(this.program);
        let running = true;
        while (running) {
            const [token, loc] = t.tokens(this.pc).next().value;
            switch (token) {
                case BrainfuckTokenizer.tokenIncrementDP:
                    if (this.dp<this.data.length-1) this.dp++;
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenDecrementDP:
                    if (this.dp>0) this.dp--;
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenIncrementData:
                    this.data[this.dp] = (this.data[this.dp]+1)%256;
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenDecrementData:
                    this.data[this.dp] = (this.data[this.dp]-1)%256;
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenOutputData:
                    const outchar = Buffer.from([this.data[this.dp]]).toString('utf-8');
                    this.output += outchar;
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenInputData:
                    this.data[this.dp] = this.input.charCodeAt(0);
                    this.input = this.input.slice(1);
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenOpenBrace:
                    returnStack.push(loc);
                    if (this.data[this.dp] === 0) {
                        this.pc++;
                        for (let i = returnStack.length; i > 0; i--) {
                            for (const [ftkn,fl] of t.tokens(this.pc)) {
                                if (ftkn === BrainfuckTokenizer.tokenCloseBrace) {
                                    this.pc = fl;
                                    break;
                                }
                            }
                        }
                        break;
                    }
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenCloseBrace:
                    if (returnStack.length === 0) {
                        this.pc = loc+1;
                        break;
                    }
                    if (this.data[this.dp] !== 0) {
                        this.pc = returnStack.pop();
                        break;
                    }
                    returnStack.pop();
                    this.pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenEof:
                    running = false;
                    break;
            }
        }
    }
}
module.exports = BrainfuckVM;