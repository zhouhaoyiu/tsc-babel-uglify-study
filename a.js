"use strict";
var a = {
    b: "123",
    c: "aaa2",
    d: {
        e: "qqq",
        f: "xxx",
        g: {
            h: "zzz",
            qqq: {
                aa: "bbb",
            },
            i: "yyy",
        },
    },
};
var b = {
    b: "BBB",
    c: "CCC",
    d: {
        e: "EEE",
        f: "FFF",
    },
};
var str1 = "a{a.b}aa{a.c}aaa{a.d.e}c{a.d.g.h}d{a.d.g.qqq.aa}";
var str2 = "a{b.b}AAA{b.c}BBB{b.d.f}c";
function funcReplace(str, obj) {
    var reg = /\{([^\{\}]+)\}/g;
    var arr = str.match(reg);
    if (arr) {
        arr.forEach(function (item) {
            var key = item.replace(/\{|\}/g, "").substring(2);
            var keyArr = key.split(".");
            if (keyArr.length > 1) {
                var value = keyArr.reduce(function (prev, next) {
                    return prev[next];
                }, obj);
                str = str.replace(item, value);
            }
            else {
                var value = obj[key[0]];
                str = str.replace(item, value);
            }
        });
    }
    return str;
}
console.log(funcReplace(str1, a), funcReplace(str2, b));
