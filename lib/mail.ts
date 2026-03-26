import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendRentalEmail = async (to: string, carDetails: any) => {
    const mailOptions = {
        from: `"PREMIUM RENT" <${process.env.EMAIL_USER}>`,
        to: to,
        subject: "Kiralama İşleminiz Başarılı! 🚗",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 10px; overflow: hidden;">
        <div style="background-color: #2563eb; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0;">PREMIUM RENT</h1>
        </div>
        <div style="padding: 30px; color: #333;">
          <h2>Tebrikler, Yolculuk Başlıyor!</h2>
          <p>Merhaba, kiralama işleminiz başarıyla onaylandı. İşte detaylar:</p>
          <hr style="border: 0; border-top: 1px solid #eee;" />
          <p><strong>Araç:</strong> ${carDetails.brand} ${carDetails.model}</p>
          <p><strong>Süre:</strong> ${carDetails.days} Gün</p>
          <p><strong>Ödenen Tutar:</strong> ${carDetails.totalPrice} TL</p>
          <p><strong>Kiralama Tarihi:</strong> ${new Date().toLocaleDateString('tr-TR')}</p>
          <hr style="border: 0; border-top: 1px solid #eee;" />
          <p style="font-size: 12px; color: #888;">Aracınızı teslim alırken kimliğinizi ve sürücü belgenizi yanınızda bulundurmayı unutmayın.</p>
        </div>
        <div style="background-color: #f9f9f9; padding: 15px; text-align: center; font-size: 12px; color: #aaa;">
          © 2024 PREMIUM RENT A CAR | Güvenli Yolculuklar
        </div>
      </div>
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("Mail başarıyla gönderildi!");
    } catch (error) {
        console.error("Mail gönderim hatası:", error);
    }
};