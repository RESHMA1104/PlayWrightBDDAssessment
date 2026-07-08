Feature: User Registration

Background: 
Given user launches the application

Scenario: Register DemoWebshop Application
When user clicks on regiter link
And user fill the valid registration details
And user clicks on register button
Then user receives a register sucessfully message