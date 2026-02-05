/** unused module, sender to be modified */

import nodemailer from 'nodemailer'

export async function sendMail2({from='buisson@enseeiht.fr', to, subject, html}) {
    const transporter = 
    nodemailer.createTransport({
        host:'smtp.sendgrid.net',
        port:'587',
        secure:false,
        auth:{
            user:'apikey',
            pass: process.env.SENDGRID_PWD
        },
        name:'dufullstack.fr'
    });
    await transporter.sendMail(from, to, subject, html, html);
}

export async function sendMail({from='buisson@enseeiht.fr', to, subject, html}) {
    const transporter = nodemailer.createTransport({
        host:'smtp.sendgrid.net',
        port:'587',
        secure:false,
        auth:{
            user:'apikey',
            pass: process.env.SENDGRID_PWD
        },
        name:'dufullstack.fr'
    });
    await transporter.sendMail({ from, to, subject, html, html });
}

function getRandomCode4Num() {
  const num = [Math.floor(Math.random()*10), Math.floor(Math.random()*10), Math.floor(Math.random()*10), Math.floor(Math.random()*10)];
  return num[0]*1000 + num[1]*100 + num[2]*10 + num[3] ;
}

export function getRandomCode(nbcar) {
    // TODO
    return getRandomCode4Num();

}