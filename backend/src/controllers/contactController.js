const nodemailer = require('nodemailer')

async function sendContactMessage(req, res) {
  const { name, email, message } = req.body

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })

    await transporter.sendMail({
      from: `"Cérka Braids" <${process.env.SMTP_USER}>`,
      to: process.env.OWNER_EMAIL,
      subject: `Zpráva od ${name}`,
      html: `<p><strong>${name}</strong> (${email}) napsal/a:</p><p>${message}</p>`,
    })

    res.json({ message: 'Zpráva odeslána' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Nepodařilo se odeslat zprávu' })
  }
}

module.exports = { sendContactMessage }
