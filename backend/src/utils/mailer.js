const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

async function sendBookingNotification(booking) {
  const ownerMail = {
    from: `"Cérka Braids" <${process.env.SMTP_USER}>`,
    to: process.env.OWNER_EMAIL,
    subject: `Nová rezervace — ${booking.name}`,
    html: `
      <h2>Nová rezervace!</h2>
      <p><strong>Jméno:</strong> ${booking.name}</p>
      <p><strong>Kontakt:</strong> ${booking.contact}</p>
      <p><strong>Typ copánků:</strong> ${booking.serviceType}</p>
      <p><strong>Datum:</strong> ${new Date(booking.date).toLocaleDateString('cs-CZ')}</p>
      ${booking.note ? `<p><strong>Poznámka:</strong> ${booking.note}</p>` : ''}
    `,
  }

  const clientMail = {
    from: `"Cérka Braids" <${process.env.SMTP_USER}>`,
    to: booking.contact.includes('@') ? booking.contact : undefined,
    subject: 'Tvoje rezervace byla přijata ✦',
    html: `
      <h2>Ahoj ${booking.name}!</h2>
      <p>Tvoje rezervace byla přijata. Ozvu se ti co nejdřív pro potvrzení termínu.</p>
      <p><strong>Typ copánků:</strong> ${booking.serviceType}</p>
      <p><strong>Preferované datum:</strong> ${new Date(booking.date).toLocaleDateString('cs-CZ')}</p>
      <br>
      <p>— Cérka 💕</p>
    `,
  }

  await transporter.sendMail(ownerMail)
  if (clientMail.to) {
    await transporter.sendMail(clientMail)
  }
}

module.exports = { sendBookingNotification }
