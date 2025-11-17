# My own JavaScript-based library 

*Developed in 2019* 
<br>


In this project, a **JavaScript-based library** was developed to make programmers more productive. 
In this library, widely used methods have been developed for communicating with the server, working with time and date and Jalali solar date, working with strings, working with html elements, events, special Materialize CSS elements and special Bootstrap elements, etc.
The details of the different sections and the relevant methods are provided below. 
<br> 


<br><br>
<picture><img height="120px" src="logo.png" alt="icon"></picture> 
<br>


### How import 
To import the project into a web page, simply use the following code:  
```html 
<script  type="application/javascript"  src="/lib.js"></script>  
```


## Documentation 
In this section, details of the various sections of the library and the available methods are provided along with relevant explanations.


### Ajax 
This section of the library provides the necessary methods for communicating with the server. 
To access the relevant methods, simply call the `Lib.Ajax` subclass of the library. 

##### Methods: 
- `Lib.Ajax.Get(url, success, error);` <br>
  <sup>This function communicates with the server using the `HTTP GET` method. The `success` and `error` inputs are of function type.</sup> 
- `Lib.Ajax.Post(url, data, success, error);` <br>
  <sup>This function communicates with the server using the `HTTP POST` method. The `success` and `error` inputs are of function type.</sup>
- `Lib.Ajax.FileUpload(url, data, inputName, fileName, mimeTypes, minSize, maxSize, start, progress, success, error, cancel);` <br>
  <sup>This function provides the ability to upload files via Ajax. The `start`, `progress`, `success`, `error` and `cancel` inputs are of function type.</sup>   


### Time  
This section of the library provides the necessary methods for working with Jalali solar time and date. 
To access the relevant methods, simply call the `Lib.Time` subclass of the library. 

##### Methods: 
- `Lib.Time.UTC_Difference();` <br>
  <sup>This function returns the difference between the `current system time` and `Greenwich Mean Time`.</sup> 
- `Lib.Time.milliSeconds(time);` <br>
  <sup>This function takes a `time object` and returns it in `milli-seconds` in `Milli-Unix format`.</sup> 
- `Lib.Time.seconds(time);` <br>
  <sup>This function takes a `time object` and returns it in `seconds` in `Unix format`.</sup> 
- `Lib.Time.minutes(time);` <br>
  <sup>This function takes a `time object` and returns it in `minutes`.</sup>
- `Lib.Time.hours(time);` <br>
  <sup>This function takes a `time object` and returns it in `hours`.</sup>
- `Lib.Time.days(time);` <br>
  <sup>This function takes a `time object` and returns it in `days`.</sup>
- **Jalali solar date:**
	- `Lib.Time.SolarDate.Get(Seconds);` <br>
	  <sup>This function receives the time as `seconds` in `Unix format` and calculates and returns it as a `Jalali solar date`.</sup>
	- `Lib.Time.SolarDate.LeapYear(Year);` <br>
	  <sup>This function receives the `year` as a number and returns `true` if it is a leap year, otherwise it returns `false`.</sup>
	- `Lib.Time.SolarDate.ToTime(Year, Month, Day);` <br>
	  <sup>This function receives the `Jalali solar date` and returns the number of `seconds` in `unix format`.</sup>
	- `Lib.Time.SolarDate.MoonName(Month);` <br> 
	  <sup>This function receives the `Month` variable and returns the `month name` in the `Jalali solar` calendar.</sup> 


### ForEach 
Using this function, you can iterate over the elements of an object or array.
In a single call, you can pass and iterate over any number of arrays and objects at the same time.
To access this function, simply call `Lib.ForEach()`:

```js 
 Lib.ForEach(handler, item1, item2, item3, ...);
```
The `handler` input is a function that is related to the element handle and must have `key` and `value` inputs, where the first input must be `key` and the second input must be `value`. 
The rest of the inputs to the `Lib.ForEach` function can be any array or object to be passed to for traversal. 



### Text 
This section of the library provides the necessary methods for working with Strings and Texts. 
To access the relevant methods, simply call the `Lib.Text` subclass of the library. 

##### Methods: 
- `Lib.Text.isNull(text);` <br>
  <sup>This function checks whether the input `text` is `null` or `empty string`. It returns `true` if the input value is null or an empty string, otherwise it returns `false`.</sup> 
- `Lib.Text.GetNumber(text, ifNull);` <br>
  <sup>This function returns the corresponding `number` if the `text` input can be converted to a number, otherwise it returns the value `ifNull`.</sup> 
- `Lib.Text.Trim(text);` <br>
  <sup>This function removes all `blank characters` from the beginning and end of `text` string and return it.</sup> 
- `Lib.Text.priceFormat(value);` <br>
  <sup></sup>
- `Lib.Text.Get.Tel(value);` <br>
  <sup>This function takes the `amount number` as `value`, converts it to `money format`, and returns it.</sup> 
- `Lib.Text.Get.HexNumber(value);` <br> 
  <sup>This function takes a `numeric value`, converts it to `hex format`, and returns it.</sup>  
- `Lib.Text.Get.HexColor(value);` <br> 
  <sup>This function takes a `color value`, converts it to `hex format`, and returns it.</sup> 
- `Lib.Text.Is.Email(value);` <br> 
  <sup>This function checks the format of the input `value` and then returns `true` if the input value is a valid email, and `false` otherwise.</sup> 
- `Lib.Text.Is.Tel(value);` <br>
  <sup>This function checks the format of the input `value` and then returns `true` if the input value is a valid phone number, and `false` otherwise.</sup> 
- `Lib.Text.Is.Number(value);` <br>
  <sup>This function checks the input `value` and then returns `true` if the input value is a number, and `false` otherwise.</sup> 
- `Lib.Text.Is.CharOnly(value);` <br>
  <sup>This function checks the input `value` and then returns `true` if the input value is a string of letters, and `false` otherwise.</sup> 
- `Lib.Text.Is.HexNumber(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a hex number, and `false` otherwise.</sup> 


### Check  
This section of the library provides the necessary methods for check types in javascript. 
To access the relevant methods, simply call the `Lib.Check` subclass of the library. 

##### Methods: 
- `Lib.Check.isNumeric(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a number, and `false` otherwise.</sup> 
- `Lib.Check.isString(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a string, and `false` otherwise.</sup> 
- `Lib.Check.isObject(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a object, and `false` otherwise.</sup> 
- `Lib.Check.isArray(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a array, and `false` otherwise.</sup> 
- `Lib.Check.isFunction(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a function, and `false` otherwise.</sup> 
- `Lib.Check.isBoolean(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is a boolean, and `false` otherwise.</sup> 
- `Lib.Check.isUndefined(value);` <br> 
  <sup>This function checks the input `value` and then returns `true` if the input value is undefined, and `false` otherwise.</sup> 


### URL   
This section of the library provides the necessary methods for working with window URL. 
To access the relevant methods, simply call the `Lib.URL` subclass of the library. 

##### Methods: 
- `Lib.URL.setQueryParameter(name, value, newTab);` <br> 
  <sup>This function edits or adds a `query field` to the current page `URL` and leaving the other `query fields` as they are, then load it.</sup> 
- `Lib.URL.setQueryParameters(data, newTab);` <br> 
  <sup>This function edits or adds a list of `query fields` in the current page `URL` and leaving the other `query fields` as they are, then load it.</sup> 
- `Lib.URL.loadQuery(data, newTab);` <br> 
  <sup>This function edits or adds a list of `query fields` in the current page `URL` and removes the other `query fields`, then load it.</sup>  
- `Lib.URL.link(data);` <br> 
  <sup>This function removes all `query fields` from the current page `URL` and creates and returns the current URL with a list of new `query fields`.</sup> 


### Mouse   
This section of the library provides access to the `x` and `y` position of the mouse. 
To access the relevant methods, simply call the `Lib.Mouse` subclass of the library. 

##### Methods: 
- `Lib.Mouse.X(event);` <br> 
- `Lib.Mouse.Y(event);` <br> 


### Page   
This section of the library provides access to the `x` and `y` position of the page scroll and provides access to the `width` and `height` are from the dimensions of the page. 
To access the relevant methods, simply call the `Lib.Page` subclass of the library.  

##### Methods: 
- `Lib.Page.Width();` <br> 
- `Lib.Page.Height();` <br> 
- `Lib.Page.Scroll.X(x);` <br> 
- `Lib.Page.Scroll.Y(y);` <br> 


### Elements    
This section of the library provides the necessary methods for create html elements with javascript. 
To access the relevant methods, simply call the `Lib.Elements` subclass of the library.   

##### Methods: 
- `Lib.Elements.Create(tagname, id, classname, styles, attributes, childs, value);` <br> 
- `Lib.Elements.Text(text);` <br> 
- `Lib.Elements.Hr();` <br> 
- `Lib.Elements.Br();` <br> 
- `Lib.Elements.Div(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Table(id, classname, styles, attributes, trs);` <br> 
- `Lib.Elements.Tr(id, classname, styles, attributes, tds);` <br> 
- `Lib.Elements.Td(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Span(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.I(id, classname, styles, attributes, text);` <br> 
- `Lib.Elements.Label(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Input(id, classname, styles, attributes, value);` <br> 
- `Lib.Elements.Select(id, classname, styles, attributes, options);` <br> 
- `Lib.Elements.Optgroup(attributes, label, options);` <br> 
- `Lib.Elements.Option(attributes, text, value);` <br> 
- `Lib.Elements.TextArea(id, classname, styles, attributes, text);` <br> 
- `Lib.Elements.Hs.h1(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Hs.h2(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Hs.h3(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Hs.h4(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Hs.h5(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Hs.h6(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.P(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Form(id, classname, styles, attributes, childs);` <br> 
- `Lib.Elements.Img(id, classname, styles, attributes);` <br> 



### JQuery  
This part of the library provides autoload and event handler methods. 
In this section of the library, we used [JQuery](https://jquery.com/), so if you want to use the methods in this section, you must have added [JQuery](https://jquery.com/) to the web page first. 
To access the relevant methods, simply call the `Lib.JQuery` subclass of the library. 

##### Methods: 
- `Lib.JQuery.Autoload.add(handler);` <br> 
- `Lib.JQuery.Events.resize.Add(handler);` <br> 
- `Lib.JQuery.Events.scroll.Add(handler);` <br> 
- `Lib.JQuery.Events.blur.Add(handler);` <br> 
- `Lib.JQuery.Events.focus.Add(handler);` <br> 
- `Lib.JQuery.Events.change.Add(handler);` <br> 
- `Lib.JQuery.Events.mouseup.Add(handler);` <br> 
- `Lib.JQuery.Events.mousedown.Add(handler);` <br> 
- `Lib.JQuery.Events.mousemove.Add(handler);` <br> 
  The `handler` input in each of these methods is a function to handle the corresponding event. 
	When the `handler` is called, a data input is sent that contains information about the event.
	It is possible to add an unlimited number of handlers to each of these methods. <br> 
	Also, each of these events has a method for `removing` and `executing` handlers, which for example for the `mousemove` event is as follows: 
	- `Lib.JQuery.Events.resize.Remove(handler);` <br> 
	- `Lib.JQuery.Events.resize.Execute(data);` <br> 



### MaterializeCSS  
This part of the library provides `popups` and `UI elements` based on the materialize-css framework. 
To access the relevant methods, simply call the `Lib.MaterializeCSS` subclass of the library. 
In this section of the library, we used [JQuery](https://jquery.com/) and [Materialize-Css Framework](https://materializecss.com/), so if you want to use this section, you must have added [JQuery](https://jquery.com/) and [Materialize-Css Framework](https://materializecss.com/) to the web page first. 
Also, if you use this section, you need to attach the [with-materialize.css](with-materialize.css) file to the web page. 

##### Attach '[with-materialize.css](with-materialize.css)' file: 
```html
<link  rel="stylesheet"  href="/with-materialize.css">  
```

##### Popups: 
- `Lib.MaterializeCSS.PopUp.Show(html, elements, happy);` <br> 
- `Lib.MaterializeCSS.PopUp.Attention(title, body);` <br> 
- `Lib.MaterializeCSS.PopUp.Question(title, body, onyes);` <br> 
- `Lib.MaterializeCSS.PopUp.Result(title, body, succeed, timeout);` <br> 
- `Lib.MaterializeCSS.PopUp.Close();` <br> 

##### Elements: 
- `Lib.MaterializeCSS.Elements.Icon(icon, classname, size);` <br> 
- `Lib.MaterializeCSS.Elements.TextBox(id, isPassword, icon, name, value, onChanging, onChanged);` <br> 
- `Lib.MaterializeCSS.Elements.TextBoxInline(icon, name, value);` <br> 
- `Lib.MaterializeCSS.Elements.But(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.blue(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.cyan(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.red(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.grey(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.teal(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButFlat.green(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.ButCircle(icon, size, padding, classname, func);` <br> 
- `Lib.MaterializeCSS.Elements.FitFlatBut(text, classname, icon, func);` <br> 
- `Lib.MaterializeCSS.Elements.AjaxInline.Loading();` <br> 
- `Lib.MaterializeCSS.Elements.AjaxInline.Error(onRetry, onCancel);` <br> 
- `Lib.MaterializeCSS.Elements.UploadPanel(api, onCancel, onUpload, fileChecker);` <br> 



### Bootstrap   
This part of the library provides `popups` and `alerts` and `inputs` and `UI elements` based on the Bootstrap framework. 
To access the relevant methods, simply call the `Lib.Bootstrap` subclass of the library.  
In this section of the library, we used [JQuery](https://jquery.com/) and [Bootstrap Framework](https://getbootstrap.com/), so if you want to use this section, you must have added [JQuery](https://jquery.com/) and [Bootstrap Framework](https://getbootstrap.com/) to the web page first. 
Also, if you use this section, you need to attach the [with-bootstrap.css](with-bootstrap.css) file to the web page. 

##### Attach '[with-bootstrap.css](with-bootstrap.css)' file: 
```html
<link  rel="stylesheet"  href="/with-bootstrap.css">  
```

##### Loading
- `Lib.Bootstrap.Loading.on();` 
- `Lib.Bootstrap.Loading.off();` 

##### Alerts
- `Lib.Bootstrap.Alert(title, body, then).success();` 
- `Lib.Bootstrap.Alert(title, body, then).error();` 
- `Lib.Bootstrap.Alert.off();` 

##### UpLoad
- `Lib.Bootstrap.UpLoad(url, data, filename, mimetype, minSize, maxSize, onCancel, onSuccess);` 

##### Inputs
Using this class, you can receive any value from the user in a pop-up. 
When a value is successfully received from the user, the pop-up is closed, the `onSuccess` method is called, and the received value is passed. 

- Input String: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).string(name, value, error);` 
- Input Number: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).number(name, value, error);` 
- Input Date: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).date(name, value, error);` 
- Input Text: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).text(name, value, error);` 
- Input Price: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).price(name, value, error);` 
- Input Password: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).password(name, value, error);` 
- Input Phone: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).phone(name, value, error);` 
- Input Select: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).select(name, value, error);` 
- Input ListSelect: `Lib.Bootstrap.Input(title, description, onSuccess, onCancel).listSelect(name, value);` 

##### Question
- `Lib.Bootstrap.Question(positive, title, body, onConfirm, onCancel, width);` 
- `Lib.Bootstrap.Question.off();` 

##### Popups 
- `Lib.Bootstrap.PopUp.show(icon, title, body).small();` 
- `Lib.Bootstrap.PopUp.show(icon, title, body).medium();` 
- `Lib.Bootstrap.PopUp.show(icon, title, body).large();` 
- `Lib.Bootstrap.PopUp.show(icon, title, body).xLarge();` 
- `Lib.Bootstrap.PopUp.showByAction(icon, title, body, butName, action, cancel).small();` 
- `Lib.Bootstrap.PopUp.showByAction(icon, title, body, butName, action, cancel).medium();` 
- `Lib.Bootstrap.PopUp.showByAction(icon, title, body, butName, action, cancel).large();` 
- `Lib.Bootstrap.PopUp.showByAction(icon, title, body, butName, action, cancel).xLarge();` 
- `Lib.Bootstrap.PopUp.close();` 


##### Elements

###### element tools 
- `Lib.Bootstrap.Elements.element(id).hide();` 
- `Lib.Bootstrap.Elements.element(id).show();` 
- `Lib.Bootstrap.Elements.element(id).disable();` 
- `Lib.Bootstrap.Elements.element(id).readonly();` 
- `Lib.Bootstrap.Elements.element(id).value(value);`  
- `Lib.Bootstrap.Elements.element(id).error(error);` 

###### startup elements
- `Lib.Bootstrap.Elements.startup.date(element);` 
- `Lib.Bootstrap.Elements.startup.time(element);` 
- `Lib.Bootstrap.Elements.startup.priceField(element);` 
- `Lib.Bootstrap.Elements.startup.iCheck(element, onChange);` 

###### new elements
- `Lib.Bootstrap.Elements.new.string(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.text(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.date(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.time(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.select(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.switch(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.radio(elementId);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.check(elementId);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.phone(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.number(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.password(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.price(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.listSelect(elementId, name);`  ▶️ return: `element creator`  <sub>*see the relevant section below*</sub>
- `Lib.Bootstrap.Elements.new.block(isLeftToRight, bodyAsHtml);` 
- `Lib.Bootstrap.Elements.new.style(style);` 
- `Lib.Bootstrap.Elements.new.table(head, body);` 
- `Lib.Bootstrap.Elements.new.row(columns, classname);` 
- `Lib.Bootstrap.Elements.new.column(childs, classname);` 
- `Lib.Bootstrap.Elements.new.slide(elementId, slidesHTML, autoNext);` 

###### parse html 
- `Lib.Bootstrap.Elements.parse(html);` 


##### Element creator: 
In the first step, we will explain each method. Then we will give an example.

###### explain methods:
- `creator.name(name);`  ▶️ set `name` and return `this element creator` again
- `creator.icon(icon);`  ▶️ set `icon` and return `this element creator` again
- `creator.groupId(id);`  ▶️ set `id` and return `this element creator` again
- `creator.checked();`  ▶️ set `checked` as `true` and return `this element creator` again
- `creator.panelClass(classname);`  ▶️ set `classname` and return `this element creator` again
- `creator.value(value);`  ▶️ set `value` and return `this element creator` again
- `creator.values(array);`  ▶️ set `options value` and return `this element creator` again
- `creator.groups(array);`  ▶️ set `options group` and return `this element creator` again
- `creator.disabled(array);`  ▶️ set `disabled options` and return `this element creator` again
- `creator.selected(value);`  ▶️ set `selected value` and return `this element creator` again
- `creator.error(error);`  ▶️ set `error` and return `this element creator` again
- `creator.multiple();`  ▶️ set `multiple` as `true` and return `this element creator` again
- `creator.onfocus(func);`  ▶️ set `func` and return `this element creator` again
- `creator.onblur(func);`  ▶️ set `func` and return `this element creator` again
- `creator.onchange(func);`  ▶️ set `func` and return `this element creator` again
- `creator.disable(func);`  ▶️ set `func` and return `this element creator` again
- `creator.readonly();`  ▶️ set `readonly` as `true` and return `this element creator` again
- `creator.Labels(on,off);`  ▶️ set `on-label` and `off-label` on switch element and return `this element creator` again 
- `creator.width(width);`  ▶️ set `width` and return `this element creator` again 
- `creator.get();`  ▶️ create and return requested element. 

###### example: 
```JS
let elm = Lib.Bootstrap.Elements.new.phone('your-id', 'element name') 
					.icon('icon name') 
					.value('value')
					.onfocus(  () => { /* function-body */ } )
					.onchange( () => { /* function-body */ } )
					.onblur(   () => { /* function-body */ } ) 
					.get();  
```


