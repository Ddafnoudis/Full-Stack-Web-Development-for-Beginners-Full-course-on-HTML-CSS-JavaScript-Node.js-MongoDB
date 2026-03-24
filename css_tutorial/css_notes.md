# CSS syntax

Coding selector and declaration
e.g
html, body {
    height: 100%;
    width: 100%;
}

* body: is the selector
* height: 100%; width: 100%; : is the declaration
* Between declarations we put the semicolon ;,
The semicolon acts as a comma, anc helps adding more declarations

## Link css and html

#### if the css is in another folder start with "/"
<link rel="stylesheet" href="/css_tutorial/style.css">
#### if the css is in the same folder start with
<link rel="stylesheet" href="style.css">

## Comments in CSS

/* This is a comment */

### Connect class of html to css
Example 1
* in HTML : <h3 class="This">This element</h3>
* in CSS: .This {
    color: rgb(0, 20, 202);
} --> The dot (.) at first represents the class and apply changes
to that element only

Example 2
* in HTML : <h3 id="word_id">This element</h3>
* in CSS: #word_id {
    color: rgb(0, 20, 202);
} --> The hashtag (#) takes the word_id and apply changes 
to that element only

example 3
* in CSS: h3.Heading {
    color: rgb(0, 20, 202);
}

## Universal selector
Is a selector that affects every elements in the web page

* {

}

## Group selector
Is a selector that affects only the elements that are shown
outside the brackets
e.g
h1, p{
    color: blue;
}

## Display and visibility
* display: none --> Removes the element if remains "none"
visibility: hidden: The element is not visible but takes space
because is still there

## Combinators
Shows the relationship between different selectors
">", "+"
