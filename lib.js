/*! 
 * I am Karo  😊👍 
 * 
 * Contact me:  
 *     https://www.karo.link/ 
 *     https://github.com/iamkaro
 *     https://www.linkedin.com/in/iamkaro  
 * 
 * My own JavaScript-based library 
 * https://github.com/iamkaro/JS-LIB.git
 * Copyright © 2019 developed. 
 */


const Lib = {
    Ajax: (() => {
        const internal = {
            xhr: function (method, url, data, success, error) {
                if (FormData) {
                    let xhr = new XMLHttpRequest();
                    xhr.upload.onerror = (e) => error({error: e});
                    xhr.upload.ontimeout = () => error({error: 'Timeout-Error'});
                    xhr.onload = function () {
                        if (xhr.status === 200) success({data: xhr.response});
                        else error({error: 'Load-Error', status: xhr.status});
                    };
                    xhr.onreadystatechange = function () {
                        if (xhr.readyState === 4) {
                            xhr.response;
                        }
                    };
                    xhr.open(method, url, true);
                    xhr.send(data);
                } else error({error: 'Not-Support'});
            },
        };
        return {
            Get: function (url, success, error) {
                internal.xhr('GET', url, null, success, error);
            },
            Post: function (url, data, success, error) {
                let form = new FormData();
                for (let i = 0, k = Object.keys(data); i < k.length; i++)
                    form.append(k[i], data[k[i]]);
                internal.xhr('POST', url, form, success, error);
            },
            FileUpload: function (url, data, inputName, fileName, mimeTypes, minSize, maxSize,
                                  start, progress, success, error, cancel) {
                let input = document.createElement('input');
                input.type = 'file';
                input.multiple = false;
                input.accept = mimeTypes;
                input.onchange = function () {
                    if (input.files.length > 0) {
                        let file = input.files[0];
                        if (minSize < file.size && file.size < maxSize) {
                            if (FormData) {
                                let form = new FormData();
                                form.append(inputName, input.files[0],
                                    fileName ? fileName : input.files[0].name);
                                for (let i = 0, k = Object.keys(data); i < k.length; i++)
                                    form.append(k[i], data[k[i]]);
                                let xhr = new XMLHttpRequest();
                                let upload = function () {
                                    start({cancel: () => xhr.abort()});
                                    xhr.open('POST', url, true);
                                    xhr.send(form);
                                };
                                xhr.upload.onprogress = function (evt) {
                                    if (evt.lengthComputable)
                                        progress(Math.floor((evt.loaded * 100) / evt.total));
                                };
                                xhr.upload.onloadstart = () => (0);
                                xhr.upload.onabort = () => cancel();
                                xhr.upload.onerror = (e) =>
                                    error({reTry: upload, error: e});
                                xhr.upload.ontimeout = (e) =>
                                    error({reTry: upload, error: 'Timeout-Error'});
                                xhr.onload = function () {
                                    if (xhr.status === 200)
                                        success({reTry: upload, data: xhr.response});
                                    else
                                        error({
                                            reTry: upload,
                                            error: 'Load-Error',
                                            status: xhr.status
                                        });
                                };
                                xhr.onreadystatechange = function () {
                                    if (xhr.readyState === 4) {
                                        xhr.response;
                                    }
                                };
                                upload();
                            } else error({error: 'Not-Support'});
                        } else error({error: 'File-Size'});
                    } else cancel();
                };
                input.click();
            },
        };
    })(),
    Time: {
        /** @return{number} */
        UTC_Difference: function () {
            let UTC_Date = new Date(0);
            let UTC_Difference = new Date(
                UTC_Date.getUTCFullYear(), UTC_Date.getUTCMonth(), UTC_Date.getUTCDate()
                , UTC_Date.getUTCHours(), UTC_Date.getUTCMinutes(), UTC_Date.getUTCSeconds()
                , UTC_Date.getUTCMilliseconds());
            return UTC_Difference.getTime();
        },
        milliSeconds: function (time) {
            let timeNow = new Date();
            if ((typeof time) !== (typeof timeNow)) {
                time = timeNow;
            }
            return time.getTime();
        },
        seconds: (time) => (Math.floor((Lib.Time.milliSeconds(time)) / 1000)),
        minutes: (time) => (Math.floor((Lib.Time.milliSeconds(time)) / 60000)),
        hours: (time) => (Math.floor((Lib.Time.milliSeconds(time)) / 3600000)),
        days: (time) => (Math.floor((Lib.Time.milliSeconds(time)) / 86400000)),
        SolarDate: {
            /*** @return{boolean} */
            LeapYear: function (Year) {
                let Jump = 0, KY = 1342;
                for (; KY < Year; KY += 4) {
                    Jump += 1;
                    if ((Jump % 8) === 0) {
                        KY++;
                    }
                }
                return (KY === Year);
            },
            Get: function (Seconds) {
                Seconds = Math.floor(Seconds / 86400);
                let Result = {Y: 1348, M: 10, D: 11};
                while (Seconds > 365) {
                    if (Lib.Time.SolarDate.LeapYear(Result.Y)) {
                        Seconds -= 1;
                    }
                    Result.Y += 1;
                    Seconds -= 365;
                }
                while (Seconds > 30) {
                    if (Result.M < 7) {
                        Seconds -= 31;
                    } else if (Result.M < 12) {
                        Seconds -= 30;
                    } else {
                        if (Lib.Time.SolarDate.LeapYear(Result.Y)) {
                            Seconds -= 30;
                        } else {
                            Seconds -= 29;
                        }
                        Result.Y += 1;
                        Result.M = 0;
                    }
                    Result.M += 1;
                }
                let t = 29;
                if (Lib.Time.SolarDate.LeapYear(Result.Y)) {
                    t = 30;
                }
                while (Seconds > 0) {
                    if (Result.M < 7) {
                        if (Result.D < 31) {
                            Result.D += 1;
                        } else {
                            Result.D = 1;
                            Result.M += 1;
                        }
                    } else if (Result.M < 12) {
                        if (Result.D < 30) {
                            Result.D += 1;
                        } else {
                            Result.D = 1;
                            Result.M += 1;
                        }
                    } else {
                        if (Result.D < t) {
                            Result.D += 1;
                        } else {
                            Result.D = 1;
                            Result.M = 1;
                            Result.Y += 1;
                        }
                    }
                    Seconds -= 1;
                }
                return Result;
            },
            /*** @return{number} */
            ToTime: function (Year, Moon, Day) {
                let Result = 0, Y, M;
                for (Y = 1348; Y < Year; Y++) {
                    if (Lib.Time.SolarDate.LeapYear(Y)) {
                        Result += 366;
                    } else {
                        Result += 365;
                    }
                }
                M = 10;
                for (; M < Moon; M++) {
                    if (M < 7) {
                        Result += 31;
                    } else if (M < 12) {
                        Result += 30;
                    }
                }
                while (M > Moon) {
                    M -= 1;
                    if (M < 7) {
                        Result -= 31;
                    } else if (M < 12) {
                        Result -= 30;
                    }
                }
                Result += Day - 11;
                Result = Result * 86400;
                return Result;
            },
            /*** @return{string} */
            MoonName: function (Moon) {
                return [
                    'فروردین', 'اردیبهشت', 'خرداد'
                    , 'تیر', 'مرداد', 'شهریور'
                    , 'مهر', 'آبان', 'آذر'
                    , 'دی', 'بهمن', 'اسفند'
                ][Moon - 1];
            }
        },
    },
    ForEach: function (func) {
        if (Lib.Check.isFunction(func)) {
            for (let i = 1, arg, keys; i < arguments.length; i++) {
                arg = arguments[i];
                if (Lib.Check.isObject(arg) || Lib.Check.isArray(arg)) {
                    keys = Object.keys(arg);
                    keys.forEach(function (key) {
                        func(key, arg[key]);
                    });
                } else func(null, arg);
            }
        }
    },
    Text: {
        isNull: (Text) => ((Text === null) || (Text === '')),
        GetNumber: function (Text, ifNull) {
            let b = false;
            if ((Text !== null) && ((typeof Text).toLowerCase() === 'string')) {
                Text = Text.trim();
                if (Text.length > 0) {
                    b = true;
                    let i = 0;
                    if (Text[i] === '-') {
                        i += 1;
                    }
                    for (; (i < Text.length) && b; i++) {
                        b = ((Text[i] === '0')
                            || (Text[i] === '1')
                            || (Text[i] === '2')
                            || (Text[i] === '3')
                            || (Text[i] === '4')
                            || (Text[i] === '5')
                            || (Text[i] === '6')
                            || (Text[i] === '7')
                            || (Text[i] === '8')
                            || (Text[i] === '9'));
                    }
                }
            }
            return (b) ? (parseInt(Text)) : ifNull;
        },
        /** @return{string} */
        Trim: function (Text) {
            let St = '', i, b = false;
            for (i = 0; i < Text.length; i++) {
                if ((Text[i] !== ' ') && (Text[i] !== "\t") && (Text[i] !== '\n') && (Text[i] !== '\r')) {
                    if (b) {
                        St += ' ';
                        b = false;
                    }
                    St += Text[i];
                } else if (St !== '') {
                    b = true;
                }
            }
            return St;
        },
        priceFormat: function (value) {
            if (Lib.Check.isNumeric(value)) value += '';
            if (Lib.Check.isString(value)) {
                let v = value.trim(), i, r = '', j = 0;
                while (v.substr(0, 1) === '0') v = v.substr(1);
                for (i = v.length - 1; i >= 0; i--)
                    r = (((((j = j + 1) % 3) === 0) && (i > 0)) ? ',' : '') + v[i] + r;
                value = (r === '') ? '0' : r;
            }
            return value;
        },
        Get: {
            /** @return{string} */
            Tel: function (Text) {
                if (Lib.Text.Is.Tel(Text)) {
                    Text = Text.trim();
                    if (Text[0] === '0') {
                        Text = Text.substr(1, Text.length - 1);
                    } else if (Text.substr(0, 4) === '+98.') {
                        Text = Text.substr(4, Text.length - 4);
                    } else if (Text.substr(0, 3) === '+98' || Text.substr(0, 3) === '98.') {
                        Text = Text.substr(3, Text.length - 3);
                    } else if (Text.substr(0, 2) === '98') {
                        Text = Text.substr(2, Text.length - 2);
                    }
                    return ('+98.' + Text);
                } else {
                    return ('');
                }
            },
            /** @return{string} */
            HexNumber: function (number) {
                let H = [], i = 0;
                while (number >= 1) {
                    H[i] = number % 16;
                    i += 1;
                    number = Math.floor(number / 16);
                }
                let Text = '';
                for (i = 0; i < H.length; i++) {
                    if ((H[i] === 0)) Text += '0';
                    else if ((H[i] === 1)) Text += '1';
                    else if ((H[i] === 2)) Text += '2';
                    else if ((H[i] === 3)) Text += '3';
                    else if ((H[i] === 4)) Text += '4';
                    else if ((H[i] === 5)) Text += '5';
                    else if ((H[i] === 6)) Text += '6';
                    else if ((H[i] === 7)) Text += '7';
                    else if ((H[i] === 8)) Text += '8';
                    else if ((H[i] === 9)) Text += '9';
                    else if ((H[i] === 10)) Text += 'a';
                    else if ((H[i] === 11)) Text += 'b';
                    else if ((H[i] === 12)) Text += 'c';
                    else if ((H[i] === 13)) Text += 'd';
                    else if ((H[i] === 14)) Text += 'e';
                    else if ((H[i] === 15)) Text += 'f';
                }
                return Text;
            },
            /** @return{string} */
            HexColor: function (Text) {
                let TheColor = '';
                if (Text.length > 0) {
                    if (Text[0] === '#') {
                        if ((Text.length === 4) || (Text.length === 7)) {
                            if (Lib.Text.Is.HexNumber(Text.substr(1, Text.length - 1))) {
                                TheColor = Text;
                            }
                        }
                    }
                }
                if ((TheColor === '') && (Text.length > 4)) {
                    let t, i;
                    t = Text.split('(');
                    if (t.length > 1) {
                        Text = t[1];
                    }
                    t = Text.split(')');
                    Text = t[0];
                    Text = Text.split(',');
                    if (Text.length >= 3) {
                        for (i = 0; i < 3; i++) {
                            Text[i] = Text[i].trim();
                            if (!Lib.Text.Is.Number(Text[i])) {
                                i = 7;
                            }
                        }
                        if (i < 7) {
                            TheColor = '#';
                            for (i = 0; i < 3; i++) {
                                t = Lib.Text.Get.HexNumber(Text[i]).toString();
                                if (t.length === 1) {
                                    t = '0' + t;
                                }
                                TheColor += t;
                            }
                        }
                    }
                }
                return TheColor;
            }
        },
        Is: {
            /** @return{boolean} */
            Email: function (Text) {
                Text = Text.trim();
                let parts = Text.split('@');
                if ((parts.length === 2) && (parts[0].length > 0) && (parts[1].length > 2)) {
                    parts = parts[1].split('.');
                    return (((parts.length === 2) && (parts[0].length > 0) && (parts[1].length > 0))
                        || ((parts.length === 3) && (parts[0].length > 0)
                            && (parts[1].length > 0) && (parts[2].length > 0)));
                }
                return false;
            },
            /** @return{boolean} */
            Tel: function (Text) {
                Text = Text.trim();
                if (Text[0] === '0') {
                    Text = Text.substr(1, Text.length - 1);
                } else if (Text.substr(0, 4) === '+98.') {
                    Text = Text.substr(4, Text.length - 4);
                } else if (Text.substr(0, 3) === '+98' || Text.substr(0, 3) === '98.') {
                    Text = Text.substr(3, Text.length - 3);
                } else if (Text.substr(0, 2) === '98') {
                    Text = Text.substr(2, Text.length - 2);
                }
                if (Text.length > 4) {
                    let b = true;
                    for (let i = 0; (i < Text.length) && b; i++) {
                        b = ((Text[i] === '0')
                            || (Text[i] === '1')
                            || (Text[i] === '2')
                            || (Text[i] === '3')
                            || (Text[i] === '4')
                            || (Text[i] === '5')
                            || (Text[i] === '6')
                            || (Text[i] === '7')
                            || (Text[i] === '8')
                            || (Text[i] === '9'));
                    }
                    return (b);
                }
                return false;
            },
            /** @return{boolean} */
            Number: function (Text) {
                Text = Text.trim();
                let b = true;
                for (let i = 0; (i < Text.length) && b; i++) {
                    b = ((Text[i] === '0') || (Text[i] === '1') || (Text[i] === '2')
                        || (Text[i] === '3') || (Text[i] === '4') || (Text[i] === '5')
                        || (Text[i] === '6') || (Text[i] === '7') || (Text[i] === '8')
                        || (Text[i] === '9')
                    );
                }
                return (b);
            },
            /** @return{boolean} */
            CharOnly: function (Text, NotSymbol) {
                Text = Text.trim().toLowerCase();
                let b = true;
                for (let i = 0; (i < Text.length) && b; i++) {
                    b = (((Text[i] === '0') || (Text[i] === '1') || (Text[i] === '2')
                        || (Text[i] === '3') || (Text[i] === '4') || (Text[i] === '5')
                        || (Text[i] === '6') || (Text[i] === '7') || (Text[i] === '8')
                        || (Text[i] === '9')
                        || (Text[i] === 'a') || (Text[i] === 'b') || (Text[i] === 'c')
                        || (Text[i] === 'd') || (Text[i] === 'e') || (Text[i] === 'f')
                        || (Text[i] === 'g') || (Text[i] === 'h') || (Text[i] === 'i')
                        || (Text[i] === 'j') || (Text[i] === 'k') || (Text[i] === 'l')
                        || (Text[i] === 'm') || (Text[i] === 'n') || (Text[i] === 'o')
                        || (Text[i] === 'p') || (Text[i] === 'q') || (Text[i] === 'r')
                        || (Text[i] === 's') || (Text[i] === 't') || (Text[i] === 'u')
                        || (Text[i] === 'v') || (Text[i] === 'w') || (Text[i] === 'x')
                        || (Text[i] === 'y') || (Text[i] === 'z')

                    ) || ((!NotSymbol) && ((Text[i] === '_'))));
                }
                return (b);
            },
            /** @return{boolean} */
            HexNumber: function (Text) {
                Text = Text.trim().toLowerCase();
                let b = true;
                for (let i = 0; (i < Text.length) && b; i++) {
                    b = ((Text[i] === '0')
                        || (Text[i] === '1')
                        || (Text[i] === '2')
                        || (Text[i] === '3')
                        || (Text[i] === '4')
                        || (Text[i] === '5')
                        || (Text[i] === '6')
                        || (Text[i] === '7')
                        || (Text[i] === '8')
                        || (Text[i] === '9')
                        || (Text[i] === 'a')
                        || (Text[i] === 'b')
                        || (Text[i] === 'c')
                        || (Text[i] === 'd')
                        || (Text[i] === 'e')
                        || (Text[i] === 'f'));
                }
                return (b);
            }
        }
    },
    Check: (() => {
        const internal = {
            numeric: (typeof 1),
            string: (typeof ""),
            object: (typeof {}),
            array: (typeof []),
            boolean: (typeof true),
            function: (typeof (() => (0))),
            undefined: (typeof (() => {
            })()),
        };
        return {
            isNumeric: (value) => ((typeof value) === internal.numeric),
            isString: (value) => ((typeof value) === internal.string),
            isObject: (value) => ((typeof value) === internal.object),
            isArray: (value) => ((typeof value) === internal.array),
            isFunction: (value) => ((typeof value) === internal.function),
            isBoolean: (value) => ((typeof value) === internal.boolean),
            isUndefined: (value) => ((typeof value) === internal.undefined),
        };
    })(),
    URL: {
        setQueryParameter: function (name, value, newTab = false) {
            let data = {};
            data[name] = value;
            Lib.URL.setQueryParameters(data, newTab);

        },
        setQueryParameters: function (data, newTab = false) {
            let href = window.location.href;
            href = href.split('?');
            let url = href[0];
            if (href.length > 1) {
                href.shift();
                href = href.join('?');
                href = href.split('&');
                let deletes = [];
                Lib.ForEach(function (k, v) {
                    Lib.ForEach(function (name, value) {
                        if (v.split('=')[0] === name) deletes.unshift(k);
                    }, data);
                }, href);
                deletes.forEach(function (k) {
                    href.splice(k, 1);
                });

            } else {
                href = [];
            }
            /*----------*/
            Lib.ForEach(function (name, value) {
                if (!Lib.Check.isUndefined(value)) {
                    href[href.length] = (encodeURI(name) + '=' + encodeURI(value));
                }
            }, data);
            url += '?' + href.join('&');
            /*----------*/
            if (newTab) window.open(url);
            else window.location.href = url;
        },
        loadQuery: function (data, newTab = false) {
            if (newTab) window.open(Lib.URL.link(data));
            else window.location.href = Lib.URL.link(data);
        },
        link: function (data) {
            let href = window.location.href.split('?');
            let url = href[0];
            if (data) {
                url += '?';
                Lib.ForEach(function (name, value) {
                    if (!Lib.Check.isUndefined(value)) {
                        url += (encodeURI(name) + '=' + encodeURI(value) + '&');
                    }
                }, data);
            }
            return url;
        },

    },
    Mouse: {
        /** @return{number} */
        X: function (event) {
            if ((event.pageX) && (event.pageX > 0)) return (event.pageX);
            if ((event.screenX) && (event.screenX > 0)) return (event.screenX);
            if ((event.clientX) && (event.clientX > 0)) return (event.clientX);
            return (0);
        },
        /** @return{number} */
        Y: function (event) {
            if ((event.pageY) && (event.pageY > 0)) return (event.pageY);
            if ((event.screenY) && (event.screenY > 0)) return (event.screenY);
            if ((event.clientY) && (event.clientY > 0)) return (event.clientY);
            return (0);
        }
    },
    Page: {
        /** @return {number} */
        Width: () => (document.body.offsetWidth),
        /** @return {number} */
        Height: () => (document.body.offsetHeight),
        Scroll: {
            /** @return {number} */
            X: function (X) {
                if ((typeof X) === (typeof 0)) {
                    window.scrollX = X;
                    return X;
                }
                if ((window.pageXOffset) && (window.pageXOffset > 0)) return (window.pageXOffset);
                if ((window.scrollX) && (window.scrollX > 0)) return (window.scrollX);
                if ((window.document.body.scrollLeft) && (window.document.body.scrollLeft > 0))
                    return (window.document.body.scrollLeft);
                return (0);
            },
            /** @return {number} */
            Y: function (Y) {
                if ((typeof Y) === (typeof 0)) {
                    window.scrollY = Y;
                    return Y;
                }
                if ((window.pageYOffset) && (window.pageYOffset > 0)) return (window.pageYOffset);
                if ((window.scrollY) && (window.scrollY > 0)) return (window.scrollY);
                if ((window.document.body.scrollTop) && (window.document.body.scrollTop > 0))
                    return (window.document.body.scrollTop);
                return (0);
            }
        }
    },
    Elements: {
        Create: function (TagName, Id, ClassName, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, Value) {
            let Ele = document.createElement(TagName), i;
            if (!(Lib.Text.isNull(Id)))
                Ele.id = Id;
            if (!(Lib.Text.isNull(ClassName)))
                Ele.className = ClassName;
            if (!(Lib.Text.isNull(Value)))
                Ele.value = Value;
            for (i = 0; i < ArrayOfStyleArray.length; i++)
                Ele.style[ArrayOfStyleArray[i][0]] = ArrayOfStyleArray[i][1];
            for (i = 0; i < ArrayOfAttributeArray.length; i++)
                Ele[ArrayOfAttributeArray[i][0]] = ArrayOfAttributeArray[i][1];
            for (i = 0; i < ArrayOfChild.length; i++)
                Ele.insertBefore(ArrayOfChild[i], null);
            return Ele;
        },
        Text: (Text) => (document.createTextNode(Text)),
        Hr: () => (Lib.Elements.Create('hr', '', '', [], [], [], '')),
        Br: () => (Lib.Elements.Create('br', '', '', [], [], [], '')),
        Div: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('div', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        Table: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOf_Tr) =>
            (Lib.Elements.Create('table', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOf_Tr, '')),
        Tr: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOf_Td) =>
            (Lib.Elements.Create('tr', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOf_Td, '')),
        Td: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('td', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        Span: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('span', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        A: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('a', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        I: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, Text) =>
            (Lib.Elements.Create('i', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray,
                [Lib.Elements.Text(Text)], '')),
        Label: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('label', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray,
                ArrayOfChild, '')),
        Input: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, Text) =>
            (Lib.Elements.Create('input', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, [], Text)),
        Select: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfOptionOrGroup) =>
            (Lib.Elements.Create('select', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray
                , ArrayOfOptionOrGroup, '')),
        Optgroup: function (ArrayOfAttributeArray, Label, ArrayOfOption) {
            ArrayOfAttributeArray[ArrayOfAttributeArray.length] = ['label', Label];
            return Lib.Elements.Create('optgroup', '', '', [], ArrayOfAttributeArray, ArrayOfOption, '');
        },
        Option: function (ArrayOfAttributeArray, Text, Value) {
            ArrayOfAttributeArray[ArrayOfAttributeArray.length] = ['innerHTML', Text];
            return Lib.Elements.Create('option', '', '', [], ArrayOfAttributeArray, [], Value);
        },
        TextArea: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, Text) =>
            (Lib.Elements.Create('textarea', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, [], Text)),
        Hs: {
            h1: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h1', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
            h2: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h2', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
            h3: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h3', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
            h4: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h4', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
            h5: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h5', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
            h6: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
                (Lib.Elements.Create('h6', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        },
        P: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('p', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        Form: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild) =>
            (Lib.Elements.Create('form', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, ArrayOfChild, '')),
        Img: (Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray) =>
            (Lib.Elements.Create('img', Id, Class, ArrayOfStyleArray, ArrayOfAttributeArray, [], '')),

    },
    JQuery: {
        Autoload: (() => {
            const internal = {
                autoload: [],
            };
            $(document).ready(function () {
                setTimeout(function () {
                    for (let i = 0; i < internal.autoload.length; i++) {
                        internal.autoload[i]();

                    }
                }, 100);
            });
            return {
                add: function (method) {
                    if (Lib.Check.isFunction(method)) {
                        internal.autoload[internal.autoload.length] = method;
                    }
                },
            };
        })(),
        Events: (() => {
            const internal = {
                Add: function (TheList, TheFunction) {
                    if (Lib.Check.isFunction(TheFunction)) {
                        internal.Remove(TheList, TheFunction);
                        setTimeout(function () {
                            TheList.push(TheFunction);
                        }, 100);
                    }
                },
                Remove: function (TheList, TheFunction) {
                    TheList.splice(TheList.indexOf(TheFunction), 1);
                },
                RunEvent: function (Functions, data) {
                    for (let i = 0; i < Functions.length; i++) {
                        try {
                            Functions[i](data);
                        } catch (e) {
                        }
                    }
                },
                resize: [],
                scroll: [],
                focus: [],
                change: [],
                blur: [],
                mousedown: [],
                mousemove: [],
                mouseup: []
            };
            $(document).ready(function () {
                $(window).resize((event) => internal.RunEvent(internal.resize, event));
                $(window).scroll((event) => internal.RunEvent(internal.scroll, event));
                $(window).focus((event) => internal.RunEvent(internal.focus, event));
                $(window).change((event) => internal.RunEvent(internal.change, event));
                $(window).blur((event) => internal.RunEvent(internal.blur, event));
                $(window).mousedown((event) => internal.RunEvent(internal.mousedown, event));
                $(window).mousemove((event) => internal.RunEvent(internal.mousemove, event));
                $(window).mouseup((event) => internal.RunEvent(internal.mouseup, event));
            });
            return {
                resize: {
                    Add: (method) => internal.Add(internal.resize, method),
                    Remove: (method) => internal.Remove(internal.resize, method),
                    Execute: (data) => internal.RunEvent(internal.resize, data),
                },
                scroll: {
                    Add: (method) => internal.Add(internal.scroll, method),
                    Remove: (method) => internal.Remove(internal.scroll, method),
                    Execute: (data) => internal.RunEvent(internal.scroll, data),
                },
                focus: {
                    Add: (method) => internal.Add(internal.focus, method),
                    Remove: (method) => internal.Remove(internal.focus, method),
                    Execute: (data) => internal.RunEvent(internal.focus, data),
                },
                change: {
                    Add: (method) => internal.Add(internal.change, method),
                    Remove: (method) => internal.Remove(internal.change, method),
                    Execute: (data) => internal.RunEvent(internal.change, data),
                },
                blur: {
                    Add: (method) => internal.Add(internal.blur, method),
                    Remove: (method) => internal.Remove(internal.blur, method),
                    Execute: (data) => internal.RunEvent(internal.blur, data),
                },
                mousedown: {
                    Add: (method) => internal.Add(internal.mousedown, method),
                    Remove: (method) => internal.Remove(internal.mousedown, method),
                    Execute: (data) => internal.RunEvent(internal.mousedown, data),
                },
                mousemove: {
                    Add: (method) => internal.Add(internal.mousemove, method),
                    Remove: (method) => internal.Remove(internal.mousemove, method),
                    Execute: (data) => internal.RunEvent(internal.mousemove, data),
                },
                mouseup: {
                    Add: (method) => internal.Add(internal.mouseup, method),
                    Remove: (method) => internal.Remove(internal.mouseup, method),
                    Execute: (data) => internal.RunEvent(internal.mouseup, data),
                }
            };
        })(),
    },
    MaterializeCSS: {
        PopUp: (function () {
            const internal = {
                isOpen: false,
                Show: function (Icon, IconColor, BackColor, TextColor, TextHtml, Elements) {
                    internal.isOpen = true;
                    $('#PopUPs_Text').html(TextHtml);
                    let PopUPs_Buts = document.getElementById('PopUPs_Buts');
                    $(PopUPs_Buts).html('');
                    if (Elements) {
                        for (let i = 0; i < Elements.length; i++) {
                            PopUPs_Buts.insertBefore(Elements[i], null);
                        }
                    }
                    document.getElementById('PopUPs_Back').style.backgroundColor = BackColor;
                    document.getElementById('PopUPs_Logo').style.color = IconColor;
                    document.getElementById('PopUPs_Text').style.color = TextColor;
                    $('#PopUPs_Logo_Icon').html(Icon);
                    /*-----------------------------------/  show  /---*/
                    document.getElementById('PopUPs').style.display = 'block';
                    document.getElementById('PopUPs').style.opacity = '0.0';
                    setTimeout(function () {
                        if (internal.isOpen) {
                            document.getElementById('PopUPs').style.opacity = '1.0';
                        }
                    }, 100);
                },
                Close: function () {
                    internal.isOpen = false;
                    document.getElementById('PopUPs').style.opacity = '0.0';
                    setTimeout(function () {
                        if (!(internal.isOpen)) {
                            document.getElementById('PopUPs').style.display = 'none';
                        }
                    }, 300);
                }
            };
            $(document).ready(function () {
                if ($('#PopUPs').length === 0) {
                    let div = document.createElement('div');
                    document.body.appendChild(div);
                    $(div).html('<div id="PopUPs" class="My_Panel_Load" style="display: none; height: 100%; top: 0;"> \n' +
                        '    <div id="PopUPs_Back" class="My_Back" style="background-color: #ffebee; opacity: 0.8;"></div>\n' +
                        '    <table cellpadding="0" cellspacing="0" class="My_Panel">\n' +
                        '        <tr>\n' +
                        '            <td dir="ltr" style="line-height: 30px; ">\n' +
                        '                <div id="PopUPs_Logo" style="text-align: center; color: #b71c1c;">\n' +
                        '                    <i id="PopUPs_Logo_Icon" class="material-icons large">mood_bad</i>\n' +
                        '                </div>\n' +
                        '                <div id="PopUPs_Text" dir="rtl"\n' +
                        '                     style="text-align: center; font-size: 20px; color: #d32f2f;">\n' +
                        '                    <span style="font-size: 30px;">متاسفم</span><br>\n' +
                        '                    <span>سایت کامل لود نشد. مشکل در اینترنت!</span>\n' +
                        '                </div>\n' +
                        '                <div id="PopUPs_Buts" style="text-align: center; padding: 14px;">\n' +
                        '                    <button class="btn waves-effect waves-light" type="button"\n' +
                        '                            onclick="window.location.reload(true);" name="action">\n' +
                        '                        <span>لود دوباره</span>\n' +
                        '                        <i class="material-icons right">refresh</i>\n' +
                        '                    </button>\n' +
                        '                </div>\n' +
                        '            </td>\n' +
                        '        </tr>\n' +
                        '    </table>\n' +
                        '</div>');
                }
            });
            return {
                Close: () => (internal.Close()),
                Show: function (TextHtml, ButsElement, Happy) {
                    if (Happy) {
                        internal.Show('mood', '#1b5e20', '#e8f5e9', '#388e3c', TextHtml, ButsElement);
                    } else {
                        internal.Show('mood_bad', '#b71c1c', '#ffebee', '#d32f2f', TextHtml, ButsElement);
                    }
                },
                Result: function (TitleHtml, TextHtml, Succeed, TimeUp) {
                    if (Succeed) {
                        internal.Show('mood', '#1b5e20', '#e8f5e9', '#388e3c'
                            , '<span style="font-size: 30px;">' + TitleHtml + '</span><br>'
                            + '<span>' + TextHtml + '</span>'
                            , [Lib.MaterializeCSS.Elements.But('بستن', 'red', 'close', internal.Close)]);
                    } else {
                        internal.Show('mood_bad', '#b71c1c', '#ffebee', '#d32f2f'
                            , '<span style="font-size: 30px;">' + TitleHtml + '</span><br>'
                            + '<span>' + TextHtml + '</span>'
                            , [Lib.MaterializeCSS.Elements.But('بستن', 'red', 'close', internal.Close)]);
                    }
                    if ((TimeUp) && ((typeof TimeUp) === (typeof 0)) && (TimeUp > 1)) {
                        setTimeout(internal.Close, TimeUp * 1000);
                    }
                },
                Attention: function (TitleHtml, TextHtml) {
                    internal.Show('report', '#00bcd4', '#e0f7fa', '#006064'
                        , '<span style="font-size: 30px;">' + TitleHtml + '</span><br>'
                        + '<span>' + TextHtml + '</span>'
                        , [Lib.MaterializeCSS.Elements.But('بستن', 'red', 'close', internal.Close)]);
                },
                Question: function (TitleHtml, TextHtml, YesFunction) {
                    internal.Show('report_problem', '#b71c1c', '#ffebee', '#d32f2f'
                        , '<span style="font-size: 30px;">' + TitleHtml + '</span><br>'
                        + '<span>' + TextHtml + '</span>'
                        , [
                            Lib.MaterializeCSS.Elements.But('بله', 'red', 'done', function () {
                                internal.Close();
                                YesFunction();
                            })
                            , Lib.MaterializeCSS.Elements.But('نه', 'green', 'close', internal.Close)
                        ]);
                }
            };
        })(),
        Elements: {

            /*----------------------------------------/  Icon   /-----*/
            Icon: function (Icon, OtherClass, Size) {
                return Lib.Elements.I('', 'material-icons ' + OtherClass.trim()
                    , [['fontSize', Size + 'px'], ['fontWeight', 'normal']], [], Icon);
            },

            /*----------------------------------------/  TextBox  /-----*/
            TextBox: function (Id, isPassword, Icon, Name, Value, onChanging, onChanged) {
                let a = [], e;
                if (Icon !== '') {
                    a[a.length] = Lib.Elements.I('', 'material-icons prefix', [], [], Icon);
                }
                e = a[a.length] = Lib.Elements.Input(Id + '_Value', '', [], [
                    ['type', (isPassword ? 'password' : 'text')]
                    , ['onkeyup', onChanging]
                    , ['onblur', onChanged]
                ], Value);
                a[a.length] = Lib.Elements.Label('', '', [], [
                    ['for', Id + '_Value'], ['onclick', () => e.focus()]
                ], [Lib.Elements.Text(Name)]);
                a[a.length] = Lib.Elements.Div(Id + '_Message', 'Message', [], [], []);
                return Lib.Elements.Div(Id, '', [], [], [
                    Lib.Elements.Div('', 'input-field', [], [], a)
                ]);
            },
            TextBoxInline: function (Icon, Name, Value) {
                return Lib.Elements.Table('', 'TextBoxInline MyTable', [], [['dir', 'rtl']], [
                    Lib.Elements.Tr('', '', [], [], [
                        Lib.Elements.Td('', '', [['width', '1px']], [], [
                            Lib.Elements.I('', 'material-icons', [], [], Icon, '')
                        ], '')
                        , Lib.Elements.Td('', 'isValid', [['width', '100%']], [], [
                            Lib.Elements.Input('', '', []
                                , [['type', 'text'], ['placeholder', Name]], Value)
                            , Lib.Elements.Div('', 'MBox', [], [], [
                                Lib.Elements.Div('', 'Ic', [], [], [
                                    Lib.Elements.I('', 'material-icons', [], []
                                        , 'arrow_drop_up')
                                ])
                                , Lib.Elements.Div('', 'MValue', [], [], [])
                            ])
                        ])
                    ])
                ]);
            },

            /*----------------------------------------/  But   /-----*/
            But: function (Text, otherClassName, Icon, aFunction) {
                return (Lib.Elements.Create('button', '', 'btn waves-effect waves-light ' + otherClassName.trim()
                    , [['margin', '1px']], [
                        ['onclick', aFunction]
                    ], [
                        Lib.Elements.Span('', '', [], [], [Lib.Elements.Text(Text)]),
                        Lib.Elements.I('', 'material-icons right', [], [], Icon)
                    ], ''));
            },
            ButFlat: {
                red: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-red ' + otherClassName, Icon, aFunction);
                },
                green: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-green ' + otherClassName, Icon, aFunction);
                },
                blue: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-blue ' + otherClassName, Icon, aFunction);
                },
                teal: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-teal ' + otherClassName, Icon, aFunction);
                },
                cyan: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-cyan ' + otherClassName, Icon, aFunction);
                },
                grey: function (Text, otherClassName, Icon, aFunction) {
                    return Lib.MaterializeCSS.Elements.But(Text,
                        ' btn-flat ButFlat-grey ' + otherClassName, Icon, aFunction);
                }
            },
            ButCircle: function (Icon, Size, Padding, otherClassName, aFunction) {
                return (Lib.Elements.Create('button', '', 'ButCircle waves-effect waves-light ' + otherClassName.trim()
                    , [['margin', '1px'], ['fontSize', Size + 'px'], ['padding', Padding + 'px']], [
                        ['onclick', aFunction]
                    ], [Lib.Elements.I('', 'material-icons', [], [], Icon)], ''));
            },
            FitFlatBut: function (Text, ClassName, Icon, aFunction) {
                return Lib.Elements.Div('', 'FitFlatBut', [], [['dir', 'rtl'], ['onclick', aFunction]], [
                    Lib.Elements.Table('', 'MyTable waves-effect waves-light ' + ClassName, [], [], [
                        Lib.Elements.Tr('', '', [], [], [
                            Lib.Elements.Td('', '', [['verticalAlign', 'top']], [], [
                                Lib.Elements.I('', 'material-icons', [], [], Icon)
                            ])
                            , Lib.Elements.Td('', '', [], [], [
                                Lib.Elements.Span('', '', [
                                    ['display', 'inline-block']
                                    , ['padding', '1px 8px 1px 8px']
                                ], [], [Lib.Elements.Text(Text)])
                            ])
                        ])
                    ])
                ]);
            },


            /*----------------------------------------/  for Ajax   /-----*/
            AjaxInline: {
                Loading: function () {
                    return Lib.Elements.Div('', '', [['textAlign', 'center']], [], [
                        Lib.Elements.Div('', 'preloader-wrapper big active', [], [], [
                            Lib.Elements.Div('', 'spinner-layer spinner-red-only', [], [], [
                                Lib.Elements.Div('', 'circle-clipper left', [], [], [
                                    Lib.Elements.Div('', 'circle', [], [], [])
                                ])
                                , Lib.Elements.Div('', 'gap-patch', [], [], [
                                    Lib.Elements.Div('', 'circle', [], [], [])
                                ])
                                , Lib.Elements.Div('', 'circle-clipper right', [], [], [
                                    Lib.Elements.Div('', 'circle', [], [], [])
                                ])
                            ])
                        ])
                    ]);
                },
                Error: function (RetryFunction, CancelFunction) {
                    let Element = Lib.Elements.Div('', '', [['textAlign', 'center']], [], [
                        Lib.Elements.Div('', 'white-text'
                            , [['direction', 'rtl'], ['fontSize', '30px'], ['padding', '17px']], [], [
                                Lib.Elements.Text('ارتباط قطع شد!')
                            ])
                        , Lib.Elements.Br()
                        , Lib.MaterializeCSS.Elements.But('سعی مجدد',
                            'green', 'refresh', RetryFunction)
                    ]);
                    if (CancelFunction !== null) {
                        Element.insertBefore(Lib.MaterializeCSS.Elements.But('لغو',
                            'green', 'refresh', CancelFunction), null);
                    }
                    return Element;
                }
            },

            UploadPanel: function (URL, cancelFunction, uploadFunction, checkFileFunction) {
                let uP, uB;
                return (uP = Lib.Elements.Div('', '', [['display', 'none']], [], [
                    Lib.Elements.Div('', 'Upload-Loading', [['display', 'block']], [], [
                        Lib.Elements.Div('', '',
                            [
                                ['display', 'inline-block'], ['position', 'absolute']
                                , ['top', 'auto'], ['left', 'auto'], ['height', '3px']
                            ]
                            , []
                            , [
                                Lib.Elements.Div('', 'Upload-PercentId red-text'
                                    , [
                                        ['display', 'inline-block'], ['fontSize', '20px'], ['zIndex', '99']
                                        , ['position', 'absolute'], ['top', '44px'], ['left', '-25px']
                                        , ['fontWeight', 'bold'], ['width', '50px'], ['height', '27px']
                                        , ['lineHeight', '30px'], ['borderRadius', '7px']
                                    ], [], [Lib.Elements.Text('0%')])
                            ])
                        , Lib.Elements.Br()
                        , Lib.Elements.Div('', 'preloader-wrapper big active', [], []
                            , [
                                Lib.Elements.Div('', 'spinner-layer spinner-green-only', [], []
                                    , [
                                        Lib.Elements.Div('', 'circle-clipper left', [], []
                                            , [Lib.Elements.Div('', 'circle', [], [], [])])
                                        , Lib.Elements.Div('', 'gap-patch', [], []
                                            , [Lib.Elements.Div('', 'circle', [], [], [])])
                                        , Lib.Elements.Div('', 'circle-clipper right', [], []
                                            , [Lib.Elements.Div('', 'circle', [], [], [])])
                                    ])
                            ])
                        , Lib.Elements.Div('', 'progress', [], []
                            , [Lib.Elements.Div('', 'Upload-PercentBarId determinate'
                                , [['transition', 'all 0.1s 0.0s ease']], [], [])])
                    ])
                    , Lib.Elements.Div('', 'Upload-Error'
                        , [['direction', 'rtl'], ['display', 'none'], ['textAlign', 'center']], []
                        , [
                            Lib.Elements.Div('', 'red-text', [['fontSize', '24px'], ['textAlign', 'center']], []
                                , [Lib.Elements.Text('ارتباط قطع شد. مشکل در اینترنت!')])
                            , Lib.Elements.A('', 'waves-effect waves-light cyan-text btn-block'
                                , [['fontWeight', 'bold'], ['padding', '7px'], ['fontSize', '20px']]
                                , [['onclick', uploadFunction]]
                                , [
                                    Lib.Elements.I('', 'material-icons left', [], [], 'replay', '')
                                    , Lib.Elements.Span('', '', [], [], [Lib.Elements.Text('سعی مجدد')], '')
                                ])
                            , Lib.Elements.A('', 'waves-effect waves-light red-text btn-block'
                                , [['fontWeight', 'bold'], ['padding', '7px'], ['fontSize', '20px']]
                                , [['onclick', cancelFunction]]
                                , [
                                    Lib.Elements.I('', 'material-icons left', [], [], 'cancel')
                                    , Lib.Elements.Span('', '', [], [], [Lib.Elements.Text('لغو')])
                                ])
                        ])
                    , Lib.Elements.Div('', ''
                        , [['visibility', 'hidden'], ['height', '1px'], ['overflow', 'hidden'], ['lineHeight', '1px']]
                        , []
                        , [
                            Lib.Elements.Form('', 'Upload-Form', []
                                , [['method', 'post'], ['enctype', 'multipart/form-data'], ['action', URL]]
                                , [
                                    uB = Lib.Elements.Input('', 'Upload-File', []
                                        , [['name', 'TheFile'], ['type', 'file']
                                            , ['onchange', function () {
                                                if (checkFileFunction(uB)) {
                                                    uP.style.display = 'block';
                                                    uploadFunction();
                                                } else {
                                                    $(uP.parentNode).html('');
                                                }
                                            }], ['oncancel', function () {
                                                $(uP.parentNode).html('');
                                            }]]
                                        , '')
                                    , Lib.Elements.Div('', 'Upload-Result', [], [], [])
                                ])

                        ])
                ]));
            },


        },
    },
    Bootstrap: {
        Loading: {
            on: function () {
                Swal.fire({
                    title: 'صبر کنید . . . ',
                    html: '<div class="sk-spinner sk-spinner-wave">' +
                        '    <div class="sk-rect1"></div>' +
                        '    <div class="sk-rect2"></div>' +
                        '    <div class="sk-rect3"></div>' +
                        '    <div class="sk-rect4"></div>' +
                        '    <div class="sk-rect5"></div>' +
                        '</div>',
                    type: '',
                    width: 400,
                    showConfirmButton: false,
                    showCancelButton: false,
                    allowEscapeKey: false,
                });
            },
            off: () => Swal.close(),
        },
        Alert: (title, body, then) => {
            const internal = {
                show: function (mode) {
                    Swal.fire(title, body, mode).then(function () {
                        if (Lib.Check.isFunction(then)) then();
                    });
                },
            };
            Lib.Bootstrap.Alert.off = () => Swal.close();
            return {
                success: () => internal.show('success'),
                error: () => internal.show('error'),
            };
        },
        UpLoad: function (URL, data, fileName, mimeType, minSize, maxSize, cancelFunction, successFunction) {
            if ($._token) data._token = $._token;
            let panel = {
                showError: function (message, okText, cancelText, okFunction, cancelFunction) {
                    Swal.fire({
                        title: '',
                        html: message,
                        type: 'error',
                        width: 480,
                        showConfirmButton: true,
                        showCancelButton: true,
                        confirmButtonText: okText,
                        cancelButtonText: cancelText,
                        confirmButtonColor: '#009688',
                        cancelButtonColor: '#f44336',
                        buttonsStyling: true,
                        allowEscapeKey: false,
                    }).then(function (result) {
                        if (result.value) okFunction();
                        else cancelFunction();
                    });
                }
            };
            let upload = function () {
                Lib.Ajax.FileUpload(URL, data, fileName, fileName, mimeType, minSize, maxSize
                    , function (tools) {
                        Swal.fire({
                            title: '<input id="swal-percent" class="dial" type="button">',
                            html: '',
                            type: '',
                            width: 480,
                            showConfirmButton: false,
                            showCancelButton: false,
                            allowEscapeKey: false,
                        });
                        setTimeout(function () {
                            panel.percent = $('input#swal-percent')[0];
                            $(panel.percent).val('0').knob({
                                min: 0, step: 1, max: 100, width: '40px', height: '40px',
                                readOnly: true, inputColor: '#009688', fgColor: '#009688'
                                , thickness: 0.13
                            });
                        }, 100);
                    }, function (val) {
                        $(panel.percent).val(val).trigger('change');
                    }, function (data) {
                        Swal.close();
                        successFunction({
                            data: data.data,
                            reTry: data.reTry,
                            showError: panel.showError,
                        });
                    }, function (data) {
                        let message = 'خطا!';
                        if (data.error === 'Timeout-Error') message = 'مهلت درخواست تمام شد!';
                        else if (data.error === 'Load-Error')
                            message = '<h1 style="color: red;">' + data.status + '</h1>';
                        else if (data.error === 'Not-Support')
                            message = 'این مرورگر ضعیف می باشد و از درخواست شما پشتیبانی نمی کند!';
                        else if (data.error === 'File-Size') {
                            let size = function (size) {
                                if (size < 1024) return size + 'b';
                                else if ((size = Math.floor(size / 1024)) < 1024) return size + 'Kb';
                                else if ((size = Math.floor(size / 1024)) < 1024) return size + 'Mb';
                                else return Math.floor(size / 1024) + 'Gb';
                            };
                            message = 'اندازه فایل باید بین ' + size(minSize) + ' تا '
                                + size(maxSize) + ' باشد.';
                        }
                        panel.showError(message, 'سعی مجدد', 'لغو عملیات'
                            , data.reTry ? data.reTry : upload
                            , function () {
                                cancelFunction();
                            });
                    }, function () {
                        Swal.close();
                        cancelFunction();
                    });
            };
            upload();
        },
        Input: function (title, description, success, cancel) {
            $(document).off('focusin.modal');
            const internal = {
                show: function () {
                    Swal.fire({
                        title: '<div id="inline-input-title">' + title + '</div>',
                        html: '<div id="inline-input-body">' + description + '</div>'
                            + '<div id="inline-input-body-element"></div>',
                        showConfirmButton: true,
                        showCancelButton: true,
                        confirmButtonText: 'ثبت',
                        cancelButtonText: 'لغو',
                        confirmButtonColor: '#009688',
                        cancelButtonColor: '#f44336',
                        focusConfirm: true,
                        focusCancel: false,
                        buttonsStyling: true,
                        allowEscapeKey: true,
                    }).then(function (result) {
                        if (result.value) {
                            if (internal.listSelect) {
                                let all = $('#listSelect input:checked'), i, values = [];
                                for (i = 0; i < all.length; i++) values[i] = all[i].id;
                                success(values);

                            } else {
                                let value = Lib.Bootstrap.Elements.element('inputElement').value();
                                if (Lib.Check.isString(value)) value = value.trim();
                                if ((value) || Lib.Check.isNumeric(value) || Lib.Check.isBoolean(value)) {
                                    success(value);
                                } else {
                                    Lib.Bootstrap.Alert('', 'لطفا یک مقدار معبتر وارد فرمایید.', function () {
                                        internal.show();
                                        internal.inputElement();
                                    }).error();
                                }
                            }
                        } else if (cancel) cancel();
                    });
                },
                element: null,
                listSelect: false,
                width: 0,
                inputElement: function (element, listSelect, width) {
                    if (element) internal.element = element;
                    if ((listSelect) && Lib.Check.isBoolean(listSelect))
                        internal.listSelect = listSelect;
                    if ((width) && Lib.Check.isNumeric(width) && (20 < width) && (width < 100)) {
                        internal.width = width;
                    }
                    if (internal.element) {
                        setTimeout(function () {
                            $('#inline-input-body-element')[0].insertBefore(internal.element, null);
                            if (20 < internal.width && internal.width < 100) {
                                let popup = $('div.swal2-popup.swal2-modal.swal2-show')[0];
                                popup.style.width = internal.width + '%';

                            }
                        }, 99);
                    }
                },
            };
            internal.show();
            return {
                string: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.string('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                number: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.number('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                date: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.date('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                text: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.text('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                price: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.price('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                password: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.password('inputElement', name);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                phone: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.phone('inputElement', name);
                    if (value) element.value(value);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                select: function (name, value, error) {
                    let element = Lib.Bootstrap.Elements.new.select('inputElement', name);
                    if (value.values) element.values(value.values);
                    if (value.groups) element.groups(value.groups);
                    if (value.disabled) element.disabled(value.disabled);
                    if (value.selected) element.selected(value.selected);
                    if (error) element.error(error);
                    internal.inputElement(element.get());
                },
                listSelect: function (name, value) {
                    let div = Lib.Bootstrap.Elements.parse('<div id="listSelect"></div>')[0];
                    let addValue = function (v, l) {
                        if ((!value.disabled) || (value.disabled.length === 0) ||
                            (value.disabled.indexOf(Lib.Check.isNumeric(value.disabled[0]) ? parseInt(v) : v) < 0)) {
                            let e = value.multiple
                                ? Lib.Bootstrap.Elements.new.check(v).name(l)
                                : Lib.Bootstrap.Elements.new.radio(v).name(l).groupId('inputElement');
                            if ((value.selected) && (value.selected.length > 0) &&
                                (value.selected.indexOf(Lib.Check.isNumeric(value.selected[0]) ? parseInt(v) : v) > -1))
                                e.checked();
                            div.insertBefore(e.get(), null);
                        }
                    };
                    Lib.ForEach(function (key, value) {
                            if (Lib.Check.isObject(value) || Lib.Check.isArray(value)) {
                                Lib.ForEach(addValue, value);
                            } else addValue(key, value);
                        },
                        value.values ? value.values : [],
                        value.groups ? value.groups : []);
                    internal.inputElement(div, true, 70);
                },

            };
        },
        Question: function (Positive, Title, Html, confirmFunction, cancelFunction, width) {
            Swal.fire({
                title: '<div>' + Title + '</div>',
                html: '<div>' + Html + '</div>',
                type: Positive ? 'question' : 'warning',
                width: width ? width : 540,
                showConfirmButton: true,
                showCancelButton: true,
                confirmButtonText: 'بله',
                cancelButtonText: 'خیر',
                confirmButtonColor: Positive ? '#009688' : '#f44336',
                cancelButtonColor: Positive ? '#f44336' : '#009688',
                focusConfirm: Positive,
                focusCancel: !Positive,
                buttonsStyling: true,
                allowEscapeKey: false,
            }).then(function (result) {
                if (result.value) confirmFunction();
                else if (cancelFunction) cancelFunction();
            });
            Lib.Bootstrap.Question.off = () => Swal.close();
        },
        PopUp: (function () {
            const internal = {
                popUp: null,
                tools: null,
                dialog: null,
                body: null,
                icon: null,
                title: null,
                action: null,
                cancel: null,
                elementPanel: null,
                row: function (elements) {
                    $(internal.elementPanel).html(('<div class="row"></div>').trim());
                    let row = internal.elementPanel.firstChild;
                    internal.elementPanel.removeChild(row);
                    let colSM = (elements.length > 6) ? '1'
                        : ((elements.length < 2) ? '12'
                            : ((elements.length === 2) ? '6'
                                : ((elements.length === 3) ? '4'
                                    : ((elements.length === 4) ? '3' : '2'))));
                    colSM = 'col-sm-' + colSM;
                    Lib.ForEach(function (i, element) {
                        if (!element.tagName) {
                            let list = element;
                            element = Lib.Bootstrap.Elements.parse('<div></div>')[0];
                            list.forEach(function (e) {
                                element.insertBefore(e, null);
                            });
                        }
                        element.classList.add(colSM);
                        row.insertBefore(element, null);
                    }, elements);
                    return row;
                },
                removeSize: function () {
                    internal.dialog.classList.remove('modal-sm');
                    internal.dialog.classList.remove('modal-lg');
                    internal.dialog.classList.remove('modal-md');
                    internal.dialog.classList.remove('modal-xl');
                },
                scroll: function () {
                    internal.tools.style.top = -($(window).scrollTop()) + ($(internal.popUp).scrollTop()) + 'px';
                    $(internal.popUp).focus();

                },
                actionFunction: null,
                canceled: true,
                onCancel: null,
            };
            $(document).ready(function () {
                if ($('#pop-ups').length === 0) {
                    let div = document.createElement('div');
                    document.body.appendChild(div);
                    $(div).html('<div style="display: none;">\n' +
                        '    <div id="pop-up" class="modal inmodal" tabindex="-1" role="dialog" aria-hidden="true">\n' +
                        '        <div id="pop-up-tools"></div>\n' +
                        '        <div id="pop-up-dialog" class="modal-dialog modal-md">\n' +
                        '            <div class="modal-content animated bounceInRight">\n' +
                        '                <div class="modal-header">\n' +
                        '                    <a class="close close-modal" data-dismiss="modal"><span aria-hidden="true">&times;</span></a>\n' +
                        '                    <i id="pop-up-icon" class="fa modal-icon"></i>\n' +
                        '                    <h4 id="pop-up-title" class="modal-title"></h4>\n' +
                        '                </div>\n' +
                        '                <div id="pop-up-body" class="modal-body"></div>\n' +
                        '                <div class="modal-footer">\n' +
                        '                    <a id="pop-up-cancel" class="btn btn-white close-modal" data-dismiss="modal">لغو</a>\n' +
                        '                    <a id="pop-up-action" class="btn btn-primary"></a>\n' +
                        '                </div>\n' +
                        '            </div>\n' +
                        '        </div>\n' +
                        '    </div>\n' +
                        '    <div id="elementPanel"></div>\n' +
                        '</div>');
                }
                internal.popUp = $('#pop-up')[0];
                internal.tools = $('#pop-up-tools')[0];
                internal.dialog = $('#pop-up-dialog')[0];
                internal.body = $('#pop-up-body')[0];
                internal.icon = $('#pop-up-icon')[0];
                internal.title = $('#pop-up-title')[0];
                internal.action = $('#pop-up-action')[0];
                internal.cancel = $('#pop-up-cancel')[0];
                internal.elementPanel = $('#elementPanel')[0];
                $(internal.action).on('click', function (event) {
                    if (Lib.Check.isFunction(internal.actionFunction)) internal.actionFunction(event);
                    else if (Lib.Check.isString(internal.actionFunction)) eval(internal.actionFunction);
                });
                $('.close-modal').on('click', function (event) {
                    if (internal.canceled) {
                        if (Lib.Check.isFunction(internal.onCancel)) internal.onCancel(event);
                        else if (Lib.Check.isString(internal.onCancel)) eval(internal.onCancel);
                    }
                });
                $(window).on('scroll', internal.scroll);
                $(internal.popUp).on('scroll', internal.scroll);
                internal.scroll();
                let paddingRight = 0;
                $(internal.popUp).on('shown.bs.modal', function () {
                    paddingRight =
                        parseInt(window.getComputedStyle(document.body).getPropertyValue("padding-right"));
                });
                $(internal.popUp).on('hidden.bs.modal', function () {
                    if (document.body.classList.contains('swal2-shown')) {
                        document.body.style.paddingRight = paddingRight + 'px';
                    }
                });
                $(document).keyup(function (e) {
                    if (e.key === "Escape") {
                        /* escape key maps to keycode `27` */
                        internal.cancel.click();
                    }
                });

            });
            const state = {
                small: function () {
                    internal.removeSize();
                    internal.dialog.classList.add('modal-sm');
                    $(internal.popUp).modal({backdrop: 'static', keyboard: false});
                },
                medium: function () {
                    internal.removeSize();
                    internal.dialog.classList.add('modal-md');
                    $(internal.popUp).modal({backdrop: 'static', keyboard: false});
                },
                large: function () {
                    internal.removeSize();
                    internal.dialog.classList.add('modal-lg');
                    $(internal.popUp).modal({backdrop: 'static', keyboard: false});
                },
                xLarge: function () {
                    internal.removeSize();
                    internal.dialog.classList.add('modal-xl');
                    $(internal.popUp).modal({backdrop: 'static', keyboard: false});
                },
            };
            return {
                show: function (icon, title, body) {
                    $(internal.icon).html('<span class="' + icon + '"></span>');
                    $(internal.title).html(title);
                    $(internal.action).hide();
                    $(internal.cancel).html('بستن');
                    $(internal.body).html('');
                    Lib.ForEach(function (i, row) {
                        internal.body.insertBefore(internal.row(row), null);
                    }, body);
                    return state;
                },
                showByAction: function (icon, title, body, butName, action, cancel) {
                    $(internal.icon).html('<span class="' + icon + '"></span>');
                    $(internal.title).html(title);
                    $(internal.action).html(butName);
                    $(internal.action).show();
                    $(internal.cancel).html('لغو');
                    internal.actionFunction = action;
                    internal.canceled = true;
                    internal.onCancel = cancel;
                    $(internal.body).html('');
                    Lib.ForEach(function (i, row) {
                        internal.body.insertBefore(internal.row(row), null);
                    }, body);
                    return state;
                },
                close: function () {
                    internal.canceled = false;
                    internal.cancel.click();
                },
            };
        })(),
        Elements: (function () {
            const internal = {
                elements: {},
                elementPanel: null,
                createElement: function (htm, elementId) {
                    let element = internal.findElement(elementId);
                    if (element) {
                        $(element.panel).html('');
                        element.panel.parentNode.removeChild(element.panel);
                        internal.elements[elementId] = false;
                    }
                    $(internal.elementPanel).html(htm.trim());
                    element = internal.findElement(elementId);
                    internal.elementPanel.removeChild(internal.elementPanel.firstChild);
                    return element;
                },
                findElement: function (elementId) {
                    let element = internal.elements[elementId];
                    if (!(element)) {
                        let el = $('#panel_' + elementId);
                        if (el.length > 0) {
                            el = el[0];
                            element = {};
                            element.panel = el;
                            element.input = $('#' + elementId)[0];
                            element.errorPanel = el.getElementsByClassName('errorPanel');
                            element.errorPanel = (element.errorPanel.length > 0) ? element.errorPanel[0] : null;
                            element.errorLabel = el.getElementsByClassName('errorLabel');
                            element.errorLabel = (element.errorLabel.length > 0) ? element.errorLabel[0] : null;
                            internal.elements[elementId] = element;
                        }
                    }
                    return element ? element : false;
                },
            };
            $(document).ready(function () {
                internal.elementPanel = $('#elementPanel')[0];
            });
            return {
                element: function (elementId) {
                    let element = internal.findElement(elementId);
                    return {
                        hide: function () {
                            if (element) $(element.panel).hide();
                        },
                        show: function () {
                            if (element) $(element.panel).show();
                        },
                        disable: function () {
                            if (element) $(element.input).attr('disabled', 'disabled');
                        },
                        readonly: function () {
                            if (element) $(element.input).attr('readonly', 'readonly');
                        },
                        value: function (value) {
                            if (element) {
                                let tagName = element.input.tagName.trim().toLowerCase();
                                if (tagName === 'input') {
                                    let type = element.input.getAttribute('type').trim().toLowerCase();
                                    if ((type === 'radio') || (type === 'checkbox')) {
                                        if ((value === true) || (value === 1)) element.input.checked = true;
                                        else if ((value === false) || (value === 0)) element.input.checked = false;
                                        return (element.input.checked ? 1 : 0);

                                    }
                                } else if (tagName === 'select') {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value))
                                        $(element.input).val(value);
                                    return $(element.input).val();
                                } else if (tagName === 'div') {
                                    value = element.input.getAttribute('value');
                                    return Lib.Check.isString(value) ? JSON.parse(value) : [];
                                }
                                if (Lib.Check.isString(value) || Lib.Check.isNumeric(value))
                                    element.input.value = value;
                                return element.input.value;
                            }
                            return "";
                        },
                        error: function (error) {
                            if (element) {
                                if (error) {
                                    element.panel.classList.add('has-error');
                                    element.errorPanel.style.display = 'block';
                                    element.errorLabel.innerHTML = error;
                                } else {
                                    element.panel.classList.add('has-error');
                                    element.panel.classList.remove('has-error');
                                    element.errorPanel.style.display = 'none';
                                }
                            }
                        },
                    };
                },

                startup: {
                    date: function (element) {
                        $(element).pDatepicker({format: 'YYYY/MM/DD', autoClose: true});
                    },
                    time: function (element) {
                        $(element).clockpicker();
                    },
                    priceField: function (element) {
                        let blur = function (event) {
                            this.value = Lib.Text.priceFormat(this.value);
                        };
                        if (Lib.Check.isString(element)) {
                            let list = $(element);
                            if (list.length === 1) {
                                element = list[0];
                            }
                        }
                        $(element).on('focus', function (event) {
                            this.value = this.value.split(',').join('');
                        }).on('blur', blur).on('keypress', function (event) {
                            if ('0123456789'.indexOf(event.key) < 0) return false;
                        });
                        element.call_blur = blur;
                        element.call_blur();
                        element.call_blur = null;
                    },
                    iCheck: function (element, onchange) {
                        let startup = function () {
                            let e = ($(element).addClass('i-checks').iCheck({
                                checkboxClass: 'icheckbox_square-green',
                                radioClass: 'iradio_square-green',
                            }));
                            if (Lib.Check.isFunction(onchange)) e.on('ifChanged', onchange);
                        };
                        if (Lib.Check.isString(element)) {
                            let count = 0,
                                loop = function () {
                                    if ($(element).length > 0) startup();
                                    else if (count < 17) {
                                        count += 1;
                                        setTimeout(loop, 100);
                                    }
                                };
                            loop();
                        } else startup();
                    },

                },

                new: {
                    /*--------------------------------------------------------------|  new string  |----------*/
                    string: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="text" class="form-control" required=""'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '"'
                                        + ' value="' + ele.value + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new date  |----------*/
                    date: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="text" class="form-control" required=""'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    $(panel.input).on('click', function () {
                                        $(panel.input).focus();
                                    });
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    setTimeout(function () {
                                        Lib.Bootstrap.Elements.startup.date(panel.input);
                                        Lib.Bootstrap.Elements.element(ele.id).value(ele.value);
                                    }, 100);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new time  |----------*/
                    time: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="text" class="form-control" required=""'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    setTimeout(function () {
                                        Lib.Bootstrap.Elements.startup.time(panel.input);
                                        Lib.Bootstrap.Elements.element(ele.id).value(ele.value);
                                    }, 100);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new select  |----------*/
                    select: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                values: [],
                                groups: [],
                                disabled: [],
                                icon: false,
                                error: false,
                                selected: false,
                                multiple: false,
                                onchange: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                values: function (array) {
                                    ele.values = array;
                                    return creator;
                                },
                                groups: function (array) {
                                    ele.groups = array;
                                    return creator;
                                },
                                disabled: function (array) {
                                    Lib.ForEach(function (key, value) {
                                        array[key] = value + '';
                                    }, array);
                                    ele.disabled = array;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                selected: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value))
                                        ele.selected = value + '';
                                    return creator;
                                },
                                multiple: function () {
                                    ele.multiple = true;
                                    return creator;
                                },
                                onchange: function (handle) {
                                    ele.onchange = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<select id="' + ele.id + '" class="form-control m-b"'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" style="margin: 0;" '
                                        + (ele.multiple ? ' multiple ' : '')
                                        + ' onchange="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onchange) ? ele.onchange : '') + '">';
                                    /*----------*/
                                    let addValue = function (value, label) {
                                        htm += '<option value="' + value + '" '
                                            + ((ele.selected === value) ? ' selected ' : '')
                                            + ((ele.disabled.indexOf(value) > -1) ? ' disabled ' : '')
                                            + '>' + label + '</option>';
                                    };
                                    Lib.ForEach(function (key, value) {
                                        if (Lib.Check.isObject(value) || Lib.Check.isArray(value)) {
                                            htm += '<optgroup label="' + key + '"></optgroup>';
                                            Lib.ForEach(addValue, value);
                                        } else addValue(key, value);
                                    }, ele.values, ele.groups);
                                    /*----------*/
                                    htm += '</select>';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';
                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onchange))
                                        $(panel.input).on('change', ele.onchange);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new switch  |----------*/
                    switch: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                icon: false,
                                checked: false,
                                onchange: false,
                                onLabel: 'ON',
                                offLabel: 'OFF',
                                width: '70%',
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                checked: function () {
                                    ele.checked = true;
                                    return creator;
                                },
                                value: function (check) {
                                    ele.checked = !!check;
                                    return creator;
                                },
                                onchange: function (handle) {
                                    ele.onchange = handle;
                                    return creator;
                                },
                                Labels: function (on, off) {
                                    ele.onLabel = on;
                                    ele.offLabel = off;
                                    return creator;
                                },
                                width: function (width) {
                                    ele.width = width;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass + '">';
                                    htm += '<style>';
                                    htm += '#panel_' + ele.id + ' .onoffswitch-inner:before {';
                                    htm += 'content: \'' + ele.onLabel + '\';';
                                    htm += '}';
                                    htm += '#panel_' + ele.id + ' .onoffswitch-inner:after {';
                                    htm += 'content: \'' + ele.offLabel + '\';';
                                    htm += '}';
                                    htm += '</style>';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += ele.name ? ('<label>' + ele.name + '</label>') : '';
                                    htm += '<div class="onoffswitch" style="width: ' + ele.width + ';">';
                                    htm += '<input id="' + ele.id + '" type="checkbox" name="' + ele.id + '"'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' class="onoffswitch-checkbox" '
                                        + (ele.checked ? ' checked ' : '')
                                        + 'onchange="' + (Lib.Check.isString(ele.onchange) ? ele.onchange : '') + '">';
                                    htm += '<label for="' + ele.id + '" class="onoffswitch-label">';
                                    htm += '<span class="onoffswitch-inner"></span>';
                                    htm += '<span class="onoffswitch-switch"></span>';
                                    htm += '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onchange))
                                        $(panel.input).on('change', ele.onchange);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new radio  |----------*/
                    radio: function (elementId) {
                        let ele = {
                                id: elementId,
                                name: false,
                                checked: false,
                                groupId: '',
                                onchange: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                name: function (name) {
                                    ele.name = name;
                                    return creator;
                                },
                                checked: function () {
                                    ele.checked = true;
                                    return creator;
                                },
                                value: function (check) {
                                    ele.checked = !!check;
                                    return creator;
                                },
                                onchange: function (handle) {
                                    ele.onchange = handle;
                                    return creator;
                                },
                                groupId: function (groupId) {
                                    ele.groupId = groupId;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" '
                                        + ' style="display: inline-block; padding: 2px; margin: 0; ">';
                                    htm += '<div class="i-checks"><label>';
                                    htm += '<input id="' + ele.id + '" type="radio" name="' + ele.groupId + '" '
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + (ele.checked ? ' checked ' : '') + '>';
                                    htm += '<span>' + ele.name + '</span></label></div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    Lib.Bootstrap.Elements.startup.iCheck('input#' + ele.id, function (event) {
                                        if (Lib.Check.isFunction(ele.onchange)) ele.onchange(event);
                                        else if (Lib.Check.isString(ele.onchange)) eval(ele.onchange);
                                    });
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new check  |----------*/
                    check: function (elementId) {
                        let ele = {
                                id: elementId,
                                name: false,
                                checked: false,
                                onchange: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                name: function (name) {
                                    ele.name = name;
                                    return creator;
                                },
                                checked: function () {
                                    ele.checked = true;
                                    return creator;
                                },
                                value: function (check) {
                                    ele.checked = !!check;
                                    return creator;
                                },
                                onchange: function (handle) {
                                    ele.onchange = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" '
                                        + ' style="display: inline-block; padding: 2px; margin: 0; ">';
                                    htm += '<div class="i-checks"><label>';
                                    htm += '<input id="' + ele.id + '" type="checkbox" name="' + ele.id + '" '
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + (ele.checked ? ' checked ' : '') + '>';
                                    htm += '<span>' + ele.name + '</span></label></div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    Lib.Bootstrap.Elements.startup.iCheck('input#' + ele.id, function (event) {
                                        if (Lib.Check.isFunction(ele.onchange)) ele.onchange(event);
                                        else if (Lib.Check.isString(ele.onchange)) eval(ele.onchange);
                                    });
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new text  |----------*/
                    text: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<textarea id="' + ele.id + '" type="text" class="form-control" '
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' required="" rows="3" style="resize: vertical;" '
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '"'
                                        + '>' + ele.value + '</textarea>';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';
                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new phone  |----------*/
                    phone: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="text" class="form-control ltr-input" '
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' required="" name="' + ele.id + '" '
                                        + ' placeholder="+98 ___ ___ ____" data-mask="+98 ### ### ####"'
                                        + ' value="' + ele.value + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new number  |----------*/
                    number: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '0',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="number" required=""'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' class="form-control ltr-input" name="' + ele.id + '" '
                                        + ' placeholder="' + ele.name + '" value="' + ele.value + '" '
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new password  |----------*/
                    password: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="password" class="form-control" '
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '" '
                                        + ' value="" required="" '
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new price  |----------*/
                    price: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                value: '0',
                                icon: false,
                                error: false,
                                onfocus: false,
                                onblur: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                value: function (value) {
                                    if (Lib.Check.isString(value) || Lib.Check.isNumeric(value)) ele.value = value;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                onfocus: function (handle) {
                                    ele.onfocus = handle;
                                    return creator;
                                },
                                onblur: function (handle) {
                                    ele.onblur = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<input id="' + ele.id + '" type="text" class="form-control" required=""'
                                        + (ele.disable ? ' disabled ' : '') + (ele.readonly ? ' readonly ' : '')
                                        + ' name="' + ele.id + '" placeholder="' + ele.name + '"'
                                        + ' value="' + ele.value + '"'
                                        + ' onfocus="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); '
                                        + (Lib.Check.isString(ele.onfocus) ? ele.onfocus : '') + '"'
                                        + ' onblur="' + (Lib.Check.isString(ele.onblur) ? ele.onblur : '') + '">';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';

                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    let panel = internal.createElement(htm, elementId);
                                    if (Lib.Check.isFunction(ele.onfocus))
                                        $(panel.input).on('focus', ele.onfocus);
                                    if (Lib.Check.isFunction(ele.onblur))
                                        $(panel.input).on('blur', ele.onblur);
                                    setTimeout(function () {
                                        Lib.Bootstrap.Elements.startup.priceField(panel.input);
                                    }, 100);
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },

                    /*--------------------------------------------------------------|  new block  |----------*/
                    block: function (isLeftToRight, html) {
                        html = html ? html : '';
                        html = isLeftToRight
                            ? '<div style="text-align: left;  direction: ltr; ">' + html + '</div>'
                            : '<div style="text-align: right; direction: rtl; ">' + html + '</div>';
                        $(internal.elementPanel).html(html.trim());
                        let block = internal.elementPanel.firstChild;
                        internal.elementPanel.removeChild(block);
                        return block;
                    },

                    /*--------------------------------------------------------------|  new table  |----------*/
                    table: function (head, body) {
                        let html = '<div class="table-responsive">' +
                            '<table class="table table-striped" style="font-size: 12px; ">' +
                            '   <thead><tr>';
                        Lib.ForEach(function (key, value) {
                            html += '<th>' + value + '</th>';
                        }, head || []);
                        html += '</tr></thead><tbody>';
                        Lib.ForEach(function (key, row) {
                            html += '<tr>';
                            Lib.ForEach(function (key, value) {
                                html += '<td>' + value + '</td>';
                            }, row || []);
                            html += '</tr>';
                        }, body || []);
                        html += '</tbody></table></div>';
                        $(internal.elementPanel).html(html);
                        let block = internal.elementPanel.firstChild;
                        internal.elementPanel.removeChild(block);
                        return block;
                    },

                    /*--------------------------------------------------------------|  new style  |----------*/
                    style: function (style) {
                        return Lib.Bootstrap.Elements.parse('<style>' + style + '</style>')[0];
                    },

                    /*--------------------------------------------------------------|  new column  |----------*/
                    column: function (elements, classname) {
                        let body = Lib.Bootstrap.Elements
                            .parse('<div><div class="' + (classname || '') + '"></div></div>')[0];
                        let column = body.firstChild;
                        Lib.ForEach(function (i, element) {
                            column.insertBefore(element, null);
                        }, elements);
                        return body;
                    },

                    /*--------------------------------------------------------------|  new row  |----------*/
                    row: function (elements, classname) {
                        let body = Lib.Bootstrap.Elements
                            .parse('<div><div class="row ' + (classname || '') + '"></div></div>')[0];
                        let row = body.firstChild;
                        let colSM = (elements.length > 6) ? '1'
                            : ((elements.length < 2) ? '12'
                                : ((elements.length === 2) ? '6'
                                    : ((elements.length === 3) ? '4'
                                        : ((elements.length === 4) ? '3' : '2'))));
                        colSM = 'col-sm-' + colSM;
                        Lib.ForEach(function (i, element) {
                            if (!element.tagName) {
                                let list = element;
                                element = Lib.Bootstrap.Elements.parse('<div></div>')[0];
                                list.forEach(function (e) {
                                    element.insertBefore(e, null);
                                });
                            }
                            element.classList.add(colSM);
                            row.insertBefore(element, null);
                        }, elements);
                        return body;
                    },

                    /*--------------------------------------------------------------|  new slide  |----------*/
                    slide: function (elementId, slidesHTML, autoNext) {
                        let htm = '';
                        Lib.ForEach(function (i, slide) {
                            htm += '<div class="item ' + ((htm === '') ? 'active' : '') + '">' + slide + '</div>';
                        }, slidesHTML);
                        return Lib.Bootstrap.Elements.parse(
                            '<div  class="carousel slide" id="' + elementId + '" ' +
                            '           data-interval="' + (autoNext ? 'true' : 'false') + '">' +
                            '<div class="carousel-inner">' + htm + '</div>' +
                            '<a data-slide="prev" href="#' + elementId + '" class="left carousel-control">' +
                            '   <span class="icon-prev"></span></a>' +
                            '<a data-slide="next" href="#' + elementId + '" class="right carousel-control">' +
                            '   <span class="icon-next"></span></a>' +
                            '</div>'
                        )[0];
                    },

                    /*--------------------------------------------------------------|  new select  |----------*/
                    listSelect: function (elementId, name) {
                        let ele = {
                                id: elementId,
                                name: name,
                                panelClass: '',
                                values: [],
                                groups: [],
                                disabled: [],
                                selected: [],
                                icon: false,
                                error: false,
                                multiple: false,
                                onchange: false,
                                disable: false,
                                readonly: false,

                            },
                            creator = {
                                panelClass: function (classname) {
                                    ele.panelClass = classname;
                                    return creator;
                                },
                                values: function (array) {
                                    ele.values = array;
                                    return creator;
                                },
                                groups: function (array) {
                                    ele.groups = array;
                                    return creator;
                                },
                                disabled: function (array) {
                                    Lib.ForEach(function (key, value) {
                                        array[key] = value + '';
                                    }, array);
                                    ele.disabled = array;
                                    return creator;
                                },
                                selected: function (array) {
                                    Lib.ForEach(function (key, value) {
                                        array[key] = value + '';
                                    }, array);
                                    ele.selected = array;
                                    return creator;
                                },
                                icon: function (icon) {
                                    ele.icon = icon;
                                    return creator;
                                },
                                error: function (error) {
                                    ele.error = error;
                                    return creator;
                                },
                                multiple: function () {
                                    ele.multiple = true;
                                    return creator;
                                },
                                onchange: function (handle) {
                                    ele.onchange = handle;
                                    return creator;
                                },
                                disable: function () {
                                    ele.disable = true;
                                    return creator;
                                },
                                readonly: function () {
                                    ele.readonly = true;
                                    return creator;
                                },

                                get: function () {
                                    let htm = '';
                                    htm += '<div id="panel_' + ele.id + '" class="form-group ' + ele.panelClass
                                        + (ele.error ? ' has-error ' : '') + '">';
                                    htm += ele.icon ? ('<i class="fa ' + ele.icon + ' right"></i>') : '';
                                    htm += '<label for="' + ele.id + '">' + ele.name + '</label>';
                                    htm += '<div id="' + ele.id + '" class="listSelect" '
                                        + ' onclick="Lib.Bootstrap.Elements.element(\'' + ele.id + '\').error(); ">';
                                    htm += '</div>';
                                    htm += '<div class="errorPanel" '
                                        + ' style="text-align: right; direction: rtl; '
                                        + (ele.error ? '' : 'display: none;')
                                        + '">';
                                    htm += '<label class="errorLabel control-label">'
                                        + (ele.error ? ele.error : '')
                                        + '</label>';
                                    htm += '</div>';
                                    htm += '</div>';
                                    /*----------*/
                                    let panel = internal.createElement(htm, elementId);
                                    let set = function (all) {
                                        let htm = all.length ? '' : 'انتخاب کنید...';
                                        all.forEach(function (v) {
                                            if (ele.values[v]) htm += '<span>' + ele.values[v] + '</span>';
                                            else {
                                                Lib.ForEach(function (k, vs) {
                                                    if (vs[v]) htm += '<span>' + vs[v] + '</span>';
                                                }, ele.groups);
                                            }
                                        });
                                        $('#' + ele.id).html(htm)[0].setAttribute('value', JSON.stringify(all));
                                    };
                                    setTimeout(function () {
                                        set(ele.selected);
                                    }, 130);
                                    if (!(ele.disable || ele.readonly)) {
                                        $(panel.input).on('click', function (e) {
                                            ele.selected = JSON.parse($('#' + ele.id)[0]
                                                .getAttribute('value'));
                                            Lib.Bootstrap.Input('<i class="fa fa-slack"></i>', '',
                                                function (all) {
                                                    set(all);
                                                    if (Lib.Check.isFunction(ele.onchange)) ele.onchange();
                                                    else if (Lib.Check.isString(ele.onchange)) eval(ele.onchange);
                                                }).listSelect(ele.name, ele);
                                        });
                                    }
                                    return panel.panel;
                                },
                            };
                        return creator;
                    },


                    /*--------------------------------------------------------------|  new end!  |----------*/
                },

                parse: function (html) {
                    if (!html) {
                        html = '<div></div>';
                    }
                    $(internal.elementPanel).html(html.trim());
                    let all = [], e;
                    while ((e = internal.elementPanel.firstChild)) {
                        all[all.length] = e;
                        internal.elementPanel.removeChild(e);
                    }
                    return all;
                },


            };
        })(),
    },
};

