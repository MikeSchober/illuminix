# Contributing to Illuminix

One of my main goals in building Illuminix was to build a very simple web application that would allow for easy collaboration and constant growth. With that in mind, the logic behind the app is modularized and most of the rendering logic is abstracted away. 

I am most interested in contributions that add logic for additional math concepts to the app. The app is structured such that only classes.js and logic.js need added logic to add additional concepts.

### Here is a brief overview of the structure of the app:

| SCRIPT | TYPE | PURPOSE |
| --- | --- | --- |
| classes.js | class definitions | define data structures for each math topic |
| ui.js | object | holds objects that contain functions that build DOM elements for answer submit and extracting answer into specific data type |
| logic.js | object | holds functions that return objects containing all data needed to render the problem |
| render.js | function | takes object returned from logic and renders the problem and all associated functionality |
| modal.js | IIFE | handles modal display and session logic |


## To add new math concepts: 
- All data structures that are needed for the new concept should be defined in classes.js using JavaScript class syntax
  - class definition for each math topic must include an instance method called domPrint() that builds and returns a DOM element to display each instance of the math object in the browser
  - see template object definition in classes.js
- A function should be added to the object in logic.js (taking as args: topic (string) and g (boolean)), returning an instance of the Challenge class (see definition in classes.js and overview below)
  - a template function has been built in logic.js to provide an overview of the structure needed for this function
  - a valid instance of the Challenge class contains all the data needed for the app to render and handle the defined concept(s)
- Included with your logic, please provide a topic name and a list of concept name strings for use as args in your logic function (see reverseMap in modal.js for structure)
  - the topic name is just the general label for the math topic (matrix, etc.). this is not used in any logic
  - the concept name strings are used as arg in your logic function to generate corresponding problem-type
  - the both the topic name and the concept names will be used for user-selection in the modal


### Here is a more in-depth overview of the properties in the Challenge class:

| PROPERTY | TYPE | DEFAULT | DESCRIPTION |
| --- | --- | --- | --- |
| inst | function | REQUIRED | generates instructions for generated problem. returns DOM element (div) |
| problem | DOM element | REQUIRED | DOM element that that displays the problem to the user (should be a DIV element. displayed in #ops-box div)  |
| solution | object | REQUIRED | a class instance containing the solution to the generated problem |
| ui | object | REQUIRED | reference to object in ui.js that contains function to build user answer UI and function to extract answer to specific data type |
| checkans | function | REQUIRED | function that checks user's answer for the generated problem. takes data returned from ui.extractAnswer (see corresponding extractAnswer function for data type) and returns object in form: {correct: boolean , answer: class instance containing the user's submitted solution } |
| psblUndef | boolean | true | boolean as to whether or not solution psbly undefined |
| graded | boolean | true | boolean as to whether or not the user selected graded experience |

### About styling
See the beginning of the stylesheet for an overview of its structure. The only styling that should be needed for the addition of new math concepts is that which handles the display of the DOM element that is contained in the "problem" property of each instance of the Challenge class. See the overview of the Challenge class above. Remember, the domPrint() method is a required method for each topic class that is defined, so this styling will handle the rendering of any topic element as well (for example, this styling handles the display of any matrix element printed to the DOM via Matrix.domPrint(), as well as the display of a given problem). Any added CSS should be added to the end of the CONCEPT-SPECIFIC sections of the CSS document. Please use the cascade to add responsive styling, and please add comments as appropriate and keep your CSS organized within the CONCEPT-SPECIFIC section. If you need to make changes to other parts of the CSS doc, please add comments as to why this is needed.

Please read the following guidelines before submitting any changes.

## How to contribute
To contribute changes, fork the repo, create a new branch based on the `main` branch, make your improvements, then open a PR to `main`.

## Welcome changes
- logic for additional math concepts
- logic enhancements
- bug fixes

## Changes that are not likely to be accepted
- changes to the core structure of the app (core structure meaning the app’s presentation, purpose, or fundamental design)
- changes that add significant complexity to the app, its structure, and/or its logic
- changes that would require collection of user data (things like user profile functionality, progress save, etc.)
- changes to code format or white space, or that are otherwise only aesthetic in nature
- changes that involve API calls to third-party APIs are not likely to be accepted due to the complexity involved in determining data processing and privacy implications for end users

## Changes that WILL NOT be accepted
- changes that include AI-generated code. Do not submit AI-generated code

## Licensing
All contributions to Illuminix are licensed under the MIT license. By contributing, you agree to license your contribution under this license.

## Other requests
Introduce yourself and let me know who you are!

Regarding pull requests, please test your changes before submitting them. Also, please write a clear PR description that describes what is being changed/improved and why. Also, please use proper grammar and spelling, and please try to use clear remarks in your code where needed.

I’m really excited to share this and to hopefully collaborate with others in growing this app! If you have any feedback or questions, you can find my contact information on my portfolio site at www.mikeschober.dev

**Thank you for reading and for your interest in contributing!**
**-Mike**
