const myInfo = new URLSearchParams(window.location.search);

const submittedTimestamp = new Date(myInfo.get('timestamp'));
const formattedTimestamp = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeStyle: 'short'
}).format(submittedTimestamp);

document.querySelector('#thank-you').innerHTML = `
<h1>Thank you, ${myInfo.get('fname')} ${myInfo.get('lname')}!</h1>
<p class="success">We'll send you our cooking tips for ${myInfo.get('food')} in a 1-2 days.</p>
<p>If you have any questions or suggestions, kindly message us at filipinocuises101@gmail.com</p>
<p class="date">${formattedTimestamp}</p>`