// Owner settings. Edit this file, commit, and the live site updates.
window.FANGTIDE_CONFIG = {
  owner: 'ympandalt-dotcom',
  // Sites allowed to run the official game (fork.js checks this).
  allowedHosts: ['ympandalt-dotcom.github.io', 'localhost', '127.0.0.1'],
  // Sign in with Apple. Needs a paid Apple Developer account: create a Services ID with
  // "Sign in with Apple" on, register your site's domain and return URL, then paste both here.
  // Sign in with Google (free): in Google Cloud Console make an OAuth client of type "Web application",
  // add your site's address under "Authorized JavaScript origins", then paste the client ID here.
  google: { clientId: '950239732118-r39vab5l6fh07epk5acl3vqbe0lsncem.apps.googleusercontent.com' },   // e.g. '1234567890-abc.apps.googleusercontent.com'
  // Fangtide PLUS (README explains the setup). It stays closed until productId and a link are filled in.
  plus: {
    productId: '',                          // from Gumroad: your membership > Content > License key
    monthly: { price: '', link: '' },       // e.g. price: '$3 a month', link: 'https://yourname.gumroad.com/l/plus'
    annual: { price: '', link: '' },        // e.g. price: '$30 a year'
    manage: 'https://app.gumroad.com/library',
    maxDevices: 5
  },
  apple: {
    clientId: '',      // e.g. 'com.yourname.fangtide.web'
    redirectURI: ''    // e.g. 'https://ympandalt-dotcom.github.io/your-repo/'
  }
};
