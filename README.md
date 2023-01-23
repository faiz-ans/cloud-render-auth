# Auth0 Extenstibility Code

This repsoitory contains all of the code used to extend the functionality of the Auth0 tenant, including Actions, Rules, and Hooks.

## Actions

* `Post-User-To-Server.js` - Deployed in "Login Flow". POST's new users via HTTP to the Active Directory Server on sign-up.


## Rules

* `UserName-from-GivenName-and-FamilyName.js` - Changes the user's "nickname" attribute to the format "GivenName FamilyName" on sign up.
