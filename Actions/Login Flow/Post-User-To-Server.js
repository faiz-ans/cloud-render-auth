const server = "http://198.59.164.170:8001"; //API Server URL

const axios = require("axios");

//Handler that will be called during the execution of a PostLogin flow.
exports.onExecutePostLogin = async ( event, api ) => {

    //Only execute code if user is logging in for the first time (Signing Up)
    if( event.stats.logins_count > 1 ) {
        return;
    }

    //POST User to API Server
    await axios.post( server + "/user/", { 
        'given_name' : event.user.given_name,
        'family_name' : event.user.family_name,
        'name' : event.user.name,
        'nickname' : event.user.given_name + ' ' + event.user.family_name,
        'email' : event.user.email
    })
    .then( function ( response ) {
        //Handle success
        console.log(response);
    })
    .catch( function ( error ) {
        //Handle error
        console.log(error);
    });

};