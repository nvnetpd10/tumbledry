import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box
} from "@material-ui/core";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

const FAQs = () => {
  const faqData = [
    {
      answer:
        'To set up a new loyalty program, go to the "Store Front" section in the Admin dashboard. Follow the prompts to define cashback rules, set eligibility criteria, and customize rewards.',
      question: "How do I set up a new loyalty program?"
    },
    {
      answer:
        'Navigate to the "Way to Earn", "Way to Burn" and "Referral" tabs under the "Point & Reward Program" section from the Admin Dashboard. Here, you can set specific cashback percentages or amounts for each event, such as sign-up bonuses, first-purchase rewards, birthday cashback, and anniversary rewards.',
      question:
        "How can I customize cashback offers for different events (e.g., sign-up, first purchase)?"
    },
    {
      answer:
        'Integration can be done via API or by using pre-built connectors available in the "Integration" section.',
      question:
        "How do I integrate the loyalty program with my existing e-commerce platform?"
    },
    {
      answer:
        'Access the "Customer" tab to view detailed logs of customer interactions, cashback rewards earned, and transactions. You can manage rewards and handle any customer service issues from this section.',
      question:
        "How can I view and manage customer activity and cashback rewards?"
    },
    {
      answer:
        'Use the "Analytics" section to track key metrics such as customer engagement, redemption rates, and overall program ROI. You can export / import reports and visualize data trends to assess program effectiveness.',
      question:
        "What are the options for monitoring the performance of the loyalty program?"
    },
    {
      answer:
        'Yes, you can pause or terminate a program from the "Point & Reward" section. Select the program, turn off the toggle for Status, and confirm your action. Note that terminating a program may affect ongoing rewards and customer experience.',
      question: "Can I pause or terminate a loyalty program?"
    },
    {
      answer:
        'Use the "Communication" section in the dashboard to send notifications, emails, or SMS messages to customers. You can customize templates for different types of communications, such as reward notifications or program updates.',
      question:
        "How do I communicate cashback rewards and program updates to customers?"
    },
    {
      answer:
        "Yes, customers can view their cashback balance and transaction history through their account dashboard on your website or app.",
      question:
        "Can customers see their cashback balance and transaction history?"
    },
    {
      answer:
        "The software employs industry-standard encryption, secure authentication protocols, and regular security audits to protect customer data. We comply with data protection regulations such as GDPR and CCPA.",
      question: "How does the software ensure customer data security?"
    },
    {
      answer:
        'Answer: Reach out to our support team via the "Contact Support" option in the dashboard. You can also email us at gaurav@farziengineer.com or call our helpline at +91-9044747946',
      question: "How can I contact support for further assistance?"
    }
  ];

  return (
    <Box style={{ borderRadius: "50px"}}>
      <Typography
        style={{
          fontFamily: "Inter",
          fontSize: "20px",
          fontWeight: 500,
          lineHeight: "24px",
          textAlign: "left",
          color:"#212636",
          marginBottom:"20px"
        }}
      >
        FAQs
      </Typography>
      {faqData.map((faq, index) => (
        <Accordion
          key={index}
          style={{
            backgroundColor: "#F6F7F9",
            marginBottom: "5px",
            padding: "5px",
            borderRadius: 4
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`faq-content-${index}`}
            id={`faq-header-${index}`}
          >
            <Typography
              style={{
                fontFamily: "Inter",
                fontSize: "17.78px",
                fontWeight: 500,
                lineHeight: "27.91px",
                textAlign: "left",
                color: "#212636"
              }}
            >
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              style={{
                fontFamily: "Inter",
                fontSize: "15.56px",
                fontWeight: 400,
                lineHeight: "24.42px",
                textAlign: "left",
                color: "#667085"
              }}
            >
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQs;
