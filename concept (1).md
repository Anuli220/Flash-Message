in react, everything is conponent-based, which is a javascript function that will help us to reuse the same code again and again
also, we will have to input and export the conponent
the conponent name and the function name will be the same and both will have the first letter as a capital
in react, we can only return one parent container or tag, one is required to render the content of the page
we can't return single elements inside a conponent, we can only create a parent container and return whatever is there inside a parent container - 
there can be unlimited conponents inside a parent container and all the containers will be rendered on the screen
We want to render the subscription card initially, and after clicking the "subscribe now" button, we will go to the congrats page. If the subscription fails,
we will render the "fail" component. For this, we will start using the "Use" state
Suppose, we only want to use one component, then we can only use the "subscription card" or the "congrats" or the "fail" option
lets introduce properties
app 
|> the app is sending data to the button
button
|> receives data
text