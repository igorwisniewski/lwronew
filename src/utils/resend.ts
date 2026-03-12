import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPurchaseEmail({
    email,
    courseTitle,
    userName = 'Kursancie'
}: {
    email: string;
    courseTitle: string;
    userName?: string;
}) {
    if (!process.env.RESEND_API_KEY) {
        console.warn('RESEND_API_KEY is missing. Email will not be sent.');
        return;
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'Lwro Online <biuro@resend.dev>', // W produkcji zmienić na własną domenę
            to: [email],
            subject: `Twój dostęp do kursu: ${courseTitle}`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; rounded: 10px;">
                    <h2 style="color: #c2410c;">Gratulacje, ${userName}!</h2>
                    <p>Właśnie otrzymałeś dostęp do kursu: <strong>${courseTitle}</strong>.</p>
                    <div style="background-color: #fff7ed; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <p style="margin: 0;"><strong>Gdzie oglądać?</strong></p>
                        <p style="margin: 5px 0;">Wszystkie swoje materiały znajdziesz w panelu kursanta:</p>
                        <p style="margin: 15px 0;">
                            <a href="${process.env.NEXT_PUBLIC_SITE_URL}/panel" style="background-color: #c2410c; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Przejdź do panelu</a>
                        </p>
                    </div>
                    <p>Jeśli nie jesteś zalogowany, użyj adresu e-mail, który podałeś podczas zakupu.</p>
                    <p style="color: #666; font-size: 14px; border-top: 1px solid #eee; padding-top: 15px; margin-top: 25px;">
                        Powodzenia w nauce!<br>
                        Zespół LWRO
                    </p>
                </div>
            `,
        });

        if (error) {
            console.error('Error sending email:', error);
            return { error };
        }

        return { data };
    } catch (err) {
        console.error('Unexpected email error:', err);
        return { error: err };
    }
}
