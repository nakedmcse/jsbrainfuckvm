// JS Brainfuck VM
class BrainfuckTokenizer {
    static validCharacters = '><+-.,[]';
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
            if(!BrainfuckTokenizer.validCharacters.includes(this.program[this.loc])) continue;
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
    }

    // Executor
    execute() {
        const returnStack = [];
        let pc = 0;
        let dp = 0;
        const t = new BrainfuckTokenizer(this.program);
        let running = true;
        while (running) {
            const [token, loc] = t.tokens(pc).next().value;
            switch (token) {
                case BrainfuckTokenizer.tokenIncrementDP:
                    if (dp<this.data.length-1) dp++;
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenDecrementDP:
                    if (dp>0) dp--;
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenIncrementData:
                    this.data[dp]++;
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenDecrementData:
                    this.data[dp]--;
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenOutputData:
                    const outchar = Buffer.from([this.data[dp]]).toString('utf-8');
                    process.stdout.write(outchar);
                    this.output += outchar;
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenInputData:
                    // TODO: Implement
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenOpenBrace:
                    returnStack.push(loc);
                    if (this.data[dp] === 0) {
                        for (let i = returnStack.length; i > 0; i--) {
                            for (const [ftkn,fl] of t.tokens()) {
                                if (ftkn === BrainfuckTokenizer.tokenCloseBrace) {
                                    pc = fl;
                                    break;
                                }
                            }
                        }
                        pc++;
                        break;
                    }
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenCloseBrace:
                    if (returnStack.length === 0) {
                        pc = loc+1;
                        break;
                    }
                    if (this.data[dp] !== 0) {
                        pc = returnStack.pop();
                        break;
                    }
                    returnStack.pop();
                    pc = loc+1;
                    break;
                case BrainfuckTokenizer.tokenEof:
                    running = false;
                    break;
            }
        }
    }
}
module.exports = BrainfuckVM;