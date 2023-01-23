# Auth0 Extenstibility Code

This repsoitory contains all of the code used to extend the functionality of the Auth0 tenant, including Actions, Rules, and Hooks.

* `PostUserToServer.js` - **Action** to be deployed within the "Login Flow" in Auth0. It POST's new users via HTTP to the Active Directory Server as they sign up.
