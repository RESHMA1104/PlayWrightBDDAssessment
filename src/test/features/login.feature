Feature: Login Functionality

Background: 
Given user launches the application

Scenario: Login DemoWebshop Application
When user clicks on Login link
And user fill the valid "<email>" and <"password">
And user clicks on Login button
Then user should see the dashboard page with "<value>"

Examples:
    | email            | password  | value         |
    | chars@gmail.com  | char@123  | Log out       |
    | chars@gmail.com  | char123   | Error Message |