function (user, context, callback) {

    //Only execute code if user is logging in for the first time (Signing Up)
    if(context.stats.loginsCount > 1) {
      return callback(null, user, context);
    }

    //Instantiate Auth0 Management Client
    var ManagementClient = require('auth0').ManagementClient;
    var management = new ManagementClient({
    token: auth0.accessToken,
    domain: auth0.domain
    });
    
    //Define Params and Data to be sent to Management API
    var userName = user.given_name + ' ' + user.family_name;
    var data = {nickname: userName};
    var params = {id: user.user_id};
    
    //Update User via Management API
    management.updateUser(params, data, function (err, user) {
    if(err) {
        console.log(err);
        return callback(new Error("Could not update user name"));
    }
    console.log("User updated:"+ user.user_id);
    return callback(null, user, context);
    });
  
  }