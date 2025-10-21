import React from 'react';

const Onboarding = () => {
  const classes = {
    videoStyle:{
      width:"80%",
      aspectRatio:"4/3"
    },
    centerAlign:{
      textAlign:"center"
    },
    colFlex:{
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      width: "100%"
    }
  }
  return (
    <div>
      <div style={classes.colFlex}>
        <iframe
          src="https://www.loom.com/embed/33eb3bc80f17496ba29481ae84de2293?sid=595a7edc-da83-4ebb-ad47-c5e4275def75"
          frameBorder="0"
          allowFullScreen
          title="Loom Video"
          style={classes.videoStyle}
        ></iframe>
        <p style={classes.centerAlign}><b>Your Retainley Dashboard Setup is in Progress...</b></p>
        <p style={classes.centerAlign}>Thank you for signing up for Retainley's Loyalty and Referral Program! Your dashboard is currently being set up by our team. We anticipate contacting you within 1-2 working days to assist you further.</p>
        <p style={classes.centerAlign}>In the meantime, please feel free to watch the demo video above for a comprehensive understanding of Retainley's features and functionalities. Should you have any urgent inquiries, don't hesitate to reach out to us at <strong>gaurav@farziengineer.com</strong></p>
        <p style={classes.centerAlign}>Happy Watching !</p>
      </div>
    </div>
  );
};

export default Onboarding;
