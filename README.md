# CS 465 Full Stack Development

## Travlr Getaways

Travlr Getaways is a full stack web application developed for CS 465. The application provides a customer-facing website where users can view available travel packages and a secure single-page application for administrators. The administrative side allows authorized users to log in and manage trip information through create, read, update, and delete operations.

The application was developed using Express, Node.js, MongoDB, Mongoose, Angular, TypeScript, JavaScript, HTML, CSS, Bootstrap, JSON, RESTful APIs, and JSON Web Tokens.

## Architecture

### Frontend Development

During this project, I used Express HTML, JavaScript, and an Angular single-page application. The customer-facing portion of the application used Express with Handlebars templates to generate and display HTML pages. Express handled requests on the server and returned complete web pages to the browser. JavaScript was also used to add application logic and connect the different parts of the project.

The administrative portion was developed as an Angular single-page application. Unlike the Express website, the SPA does not reload an entire page every time the user performs an action. Angular updates individual components as needed, which creates a faster and more interactive experience. The SPA was organized into reusable components for displaying, adding, and editing trips.

Both frontend approaches display information from the same application, but they serve different purposes. The Express website provides customers with a simple way to view trip information, while the Angular SPA provides administrators with interactive tools for managing that information.

### NoSQL Database

The backend used MongoDB because it is a flexible NoSQL database that stores information in document-based records. Trip information contains fields such as the trip code, name, resort, length, price, image, start date, and description. These fields fit naturally into MongoDB documents.

MongoDB also works well with Node.js and JSON-style data. It allowed the application to retrieve and update trip information without requiring a rigid relational database structure. Mongoose provided schemas and models that helped organize the data and communicate with the MongoDB database.

## Functionality

### JavaScript and JSON

JavaScript is a programming language used to create application behavior and logic. JSON, or JavaScript Object Notation, is a data format used to store and exchange structured information. Although JSON resembles a JavaScript object, JSON is text-based and does not contain functions or executable programming logic.

JSON connects the frontend and backend portions of the application. The Angular SPA sends HTTP requests to the Express API, and the API returns trip data in JSON format. Angular then converts that data into objects that can be displayed through the user interface. When an administrator adds or edits a trip, the updated information is sent back to the API as JSON and stored in MongoDB.

### Refactoring and Reusable Components

One major example of refactoring occurred when the original static customer-facing website was converted into an Express Model-View-Controller application. Repeated page elements were moved into reusable Handlebars layouts and partials. Trip information was also moved out of static HTML and retrieved through the application’s data layer.

I later created reusable Angular components, including the trip listing, trip card, add trip, edit trip, and login components. I also created a TripData service to keep API communication separate from the components. This prevented duplicate HTTP request code and made the application easier to maintain.

Reusable UI components improve consistency, reduce repeated code, and make testing and debugging easier. If the design or behavior of a trip card needs to change, it can be updated in one component instead of changing the same code in several locations. Components also make it easier to expand the application in the future.

## Testing

A method identifies the type of action being performed through an HTTP request. The application used GET to retrieve trip information, POST to create new information, PUT to update existing trips, and DELETE to remove trips. An endpoint is the specific API address that receives one of these requests. For example, the `/api/trips` endpoint can retrieve or create trip records, while an endpoint containing a trip code can work with a specific trip.

I tested the API endpoints to confirm that requests produced the correct responses and database changes. Testing included checking successful operations as well as possible error conditions, such as missing data, invalid trip codes, unauthorized requests, and unavailable records. I also tested the customer-facing website and Angular SPA to confirm that data from MongoDB appeared correctly.

Security added another layer to the testing process. The administrative application required a user to log in before performing protected operations. After a successful login, the server generated a JSON Web Token. The token was included with protected requests so that the backend could verify the user’s identity. I tested requests without a token, with an invalid token, and with a valid token to confirm that unauthorized users could not access protected administrative features. I also confirmed that authenticated users could successfully perform the required CRUD operations.

## Reflection

This course helped me move closer to my professional goal of becoming a software engineer by giving me experience developing an application from the database to the user interface. Before completing this project, I had worked with several of these technologies separately. This course helped me understand how frontend applications, backend servers, APIs, databases, and authentication systems operate together as one complete application.

I strengthened my skills in JavaScript, TypeScript, Angular, Express, Node.js, MongoDB, Mongoose, RESTful API development, JSON, Bootstrap, and application security. I also gained more experience with debugging, testing API endpoints, organizing code through the MVC pattern, creating reusable UI components, and using GitHub for version control and portfolio presentation.

The authentication portion of the project improved my understanding of secure login systems, password protection, JSON Web Tokens, and protected API endpoints. These skills are especially valuable because I am interested in backend development, software security, databases, and building reliable applications. Completing the Travlr Getaways project has made me a more marketable candidate by providing a full stack application that demonstrates both my technical abilities and my ability to complete a project through the entire software development process.

## Repository

GitHub Repository: [CS 465 Full Stack Development](https://github.com/Brebrepretty/CS465-FullStackDevelopment)
