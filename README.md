# JSBrainfuckVM
![tests](https://github.com/nakedmcse/jsbrainfuckvm/actions/workflows/build.yml/badge.svg)
[![GitHub issues](https://img.shields.io/github/issues/nakedmcse/jsbrainfuckvm.png)](https://github.com/nakedmcse/jsbrainfuckvm/issues)
[![last-commit](https://img.shields.io/github/last-commit/nakedmcse/jsbrainfuckvm)](https://github.com/nakedmcse/jsbrainfuckvm/commits/master)

A javascript virtual machine that implements the Brainfuck esoteric language.

## Importing

This will depend on whether you are using CJS or ESM.

For CJS:
```js
const BrainfuckVM = require("./jsbrainfuckvm.js");
```

For ESM:
```js
import BrainfuckVM from "./jsbrainfuckvm.js";
```

## Testing

The repository comes with a set of tests to verify the language features all work.
It can be run using the following from the project root directory:

```shell
npm run test
```

## Virtual Machine Architecture

The virtual machine exposes the following components to the user.

| Property | Type        | Required | Description                                     |
|----------|-------------|----------|-------------------------------------------------|
| program  | string      | Yes      | The brainfuck program to run                    |
| input    | string      | No       | Any input to be used                            |
| output   | string      | No       | Any output from the program                     |
| data     | Uint8 array | Yes      | The memory of the VM, size set at instanciation |
| pc       | number      | No       | The program counter location                    |
| dp       | number      | No       | The data pointer location                       |

The basic mode of function is that the virtual machine is a class (`BrainfuckVM`), that you make an instance
of specifying the program to run and the memory size allotted.

After you create the object you set any input you want to give it as the `input` string, and
any already in memory data using the `data` array.

You then run the program using the `execute` method.  Any output will be in the `output` string afterwards.

## Example

The following prints the given three characters the set amount of times:
```js
import BrainfuckVM from "./jsbrainfuckvm.js";

const vm = new BrainfuckVM(
    ",>,>,>[<<<.>.>.>-]",
    10
);

vm.input = "xyz";
vm.data[3] = 5;
vm.execute();

// xyz repeated 5 times
console.log(vm.output);
```