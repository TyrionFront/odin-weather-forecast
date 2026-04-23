# Introduction

The goal is to create a weather forecast site using the Visual Crossing API. You should be able to search for a specific location and toggle displaying the data in Fahrenheit or Celsius.

You should change the look of the page based on the data, maybe by changing the color of the background or by adding images that describe the weather. (You could even use the Giphy API to find appropriate weather-related gifs and display them). Asynchronous operations must be done via async/await.

## API keys, secrets, and security

If for some of the external services you're gonna use an API key will be needed and used, it should be placed into .env file with appropriate update of the .gitignore.

## Assignment

1. Set up a blank HTML document with the appropriate links to your JavaScript and CSS files.
2. Write the functions that hit the API. You're going to want functions that can take a location and return the weather data for that location. For now, just `console.log()` the information.
3. Write the functions that process the JSON data you're getting from the API and return an object with only the data you require for your app.
4. Set up a form that will let users input their location and will fetch the weather info (still just `console.log()` it).
5. Display the information on your webpage!
6. While you don't have to, if you wish to display weather icons then there can be a lot of them to import, so have a look at dynamic imports. Unlike plain template strings without an import, Webpack can read dynamic imports and still bundle all the relevant assets.
7. Add any styling you like!
8. **Optional:** add a 'loading' component that displays from the time the form is submitted until the information comes back from the API. Use DevTools to simulate network speeds.
