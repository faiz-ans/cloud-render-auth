const server = "https://4702-198-59-164-170.ngrok.io/user/"; //API Server URL

const axios = require("axios");

//Handler that will be called during the execution of a PostLogin flow.
exports.onExecutePostLogin = async ( event, api ) => {

    //Only execute code if user is logging in for the first time (Signing Up)
    if( event.stats.logins_count > 1 ) {
        return;
    }

    //POST User to API Server
    await axios.post( server, { 
        'given_name' : event.user.given_name,
        'family_name' : event.user.family_name,
        'name' : event.user.name,
        'nickname' : event.user.nickname,
        'email' : event.user.email,
        'id' : event.user.user_id
    })
    .then(function ( response ) {
        //Handle success
        console.log(response);
    })
    .catch(function ( error ) {
        //Handle error
        console.log(error);
    });

};