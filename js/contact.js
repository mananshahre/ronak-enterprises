// Enquiry form: check the details before sending
var form = document.getElementById('enquiryForm');
var formMessage = document.getElementById('formStatus');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var digits = phone.replace(/[^0-9]/g, '');

  if (name.length < 2) {
    formMessage.textContent = 'Please tell us your name, so we know whom to ask for.';
    formMessage.className = 'form-status error';
    return;
  }
  if (digits.length < 10) {
    formMessage.textContent = 'That phone number looks short. A 10-digit mobile number works best.';
    formMessage.className = 'form-status error';
    return;
  }
  var email = document.getElementById('email').value.trim();
  var subject = document.getElementById('subject').value.trim();
  var messageText = document.getElementById('message').value.trim();
  // a simple email check: something@something.something
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    formMessage.textContent = 'Please enter a valid email address, so we can write back.';
    formMessage.className = 'form-status error';
    return;
  }
  if (subject.length < 3) {
    formMessage.textContent = 'Please add a short subject for your enquiry.';
    formMessage.className = 'form-status error';
    return;
  }
  if (messageText.length < 3) {
    formMessage.textContent = 'Please tell us what you need.';
    formMessage.className = 'form-status error';
    return;
  }
  var sendButton = form.querySelector('button[type="submit"]');
  sendButton.disabled = true;
  formMessage.textContent = 'Sending...';
  formMessage.className = 'form-status';

  var details = new URLSearchParams();
  details.append('entry.1041538024', name);
  details.append('entry.595923879', phone);
  details.append('entry.1407724806', email);
  details.append('entry.1278050377', subject);
  details.append('entry.1096130930', document.getElementById('vehicle').value);
  details.append('entry.395228353', messageText);

  fetch('https://docs.google.com/forms/d/e/1FAIpQLSeHZNcR43DAi1JctVMX01iSzC6_GGSWMCtNEUVSGDtpOTfh9w/formResponse', {
    method: 'POST',
    mode: 'no-cors',
    body: details
  })
    .then(function () {
      formMessage.textContent = '';
      formMessage.className = 'form-status';
      form.reset();
      alert('Thank you for reaching out to Ronak Enterprises. We will get back to you as soon as possible.');
    })
    .catch(function () {
      formMessage.textContent = 'Sorry, that did not go through. Please call +91 98791 45577 and we will note your enquiry right away.';
      formMessage.className = 'form-status error';
    })
    .then(function () { sendButton.disabled = false; });
});
