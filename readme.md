### 6. Answer the following questions clearly:

1. What is the difference between _getElementById, getElementsByClassName, and querySelector / querySelectorAll_?
   \*getElementById
   only a single element with a specific id. That is, a single elements object.
   (id is always unique)

\*getElementByClassName

Gets all elements with the same class name and returns an html collection.
Can fetch many elements at once, but live collection (will update immediately if DOM changes).

\*querySelector

Searches for elements using a CSS selector, and returns the first matching element.
=>A single Element object.

\*querySelectorAll

Finds an element with a CSS selector, and returns all matching elements.

=> A NodeList (which can be looped over with forEach).

2. How do you _create and insert a new element into the DOM_?
   JavaScript can be used to create new elements within the DOM and place them on the page. Create new elements. Add content or attributes. Place them in the DOM (within the parent).

3. What is _Event Bubbling_ and how does it work?
   Event bubbling is the default process in a Document Object Model DOM where an event triggered on a child element bubbles up to its ancestors, propagating through the DOM tree until it reaches the document root

4. What is _Event Delegation_ in JavaScript? Why is it useful?
   Event Delegation is a technique for managing children by placing an event listener on the parent. Placing an event listener on a parent element, and handling the events of the child elements inside that parent with that single listener.
   This means that you will not place a separate event on each child, but rather place it on the parent, and use event bubbling to catch which child has been clicked.

5. What is the difference between _preventDefault() and stopPropagation()_ methods?
   This is a method of JavaScript Event, which stops the default (normal) action of the event.
   That is, the browser usually does some work automatically.
   For example,

\*Clicking on a Link (<a>) will take you to another page

\*Submitting a form will reload the page

\*Clicking on a Checkbox will select

\*If you do not want to do this default action, you have to use => event.preventDefault().
