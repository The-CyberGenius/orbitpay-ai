const HORIZON='https://horizon-testnet.stellar.org';
const server=new StellarSdk.Horizon.Server(HORIZON);
let payer=null,lastURI='',lastMemo='';

const $=id=>document.getElementById(id);
const short=s=>s.slice(0,8)+'…'+s.slice(-6);

async function fund(pub){
  const r=await fetch('https://friendbot.stellar.org?addr='+encodeURIComponent(pub));
  if(!r.ok) throw new Error('Friendbot funding failed');
  return r.json();
}
async function balance(pub){
  const a=await server.loadAccount(pub);
  return a.balances.find(b=>b.asset_type==='native')?.balance||'0';
}

$('createWallet').onclick=async()=>{
  $('wallet').textContent='Generating and funding via Friendbot…';
  try{
    payer=StellarSdk.Keypair.random();
    await fund(payer.publicKey());
    $('dest').value=payer.publicKey();
    $('wallet').innerHTML=`Wallet: ${payer.publicKey()}<br>Balance: ${await balance(payer.publicKey())} testnet XLM<br><small>Secret stays in this browser tab only. Testnet only.</small>`;
  }catch(e){$('wallet').textContent='Error: '+e.message}
};

// Local AI-style note writer: template intelligence, no API key needed.
// Swap this function for an LLM API call in production.
function aiNote({client,purpose,amount,tone}){
  const clean=purpose.trim().replace(/\.$/,'');
  if(tone==='professional') return `Hi ${client}, please find your payment request for ${clean}. The total is ${amount} XLM on Stellar. Thank you for your business.`;
  if(tone==='short') return `${client} — ${amount} XLM for ${clean}. Pay in one tap 👇`;
  return `Hey ${client}! 👋 Here's your payment link for ${clean} — ${amount} XLM, settled in seconds on Stellar. Thanks so much!`;
}

$('generate').onclick=()=>{
  const dest=$('dest').value.trim(), amount=$('amount').value;
  if(!StellarSdk.StrKey.isValidEd25519PublicKey(dest)){alert('Enter a valid Stellar G... address (or create a wallet above)');return;}
  lastMemo=('orbitpay-'+Date.now().toString(36)).slice(0,28);
  const note=aiNote({client:$('client').value||'there',purpose:$('purpose').value,amount,tone:$('tone').value});
  // SEP-7 payment URI
  lastURI=`web+stellar:pay?destination=${dest}&amount=${amount}&memo=${encodeURIComponent(lastMemo)}&memo_type=MEMO_TEXT&msg=${encodeURIComponent(note)}`;
  $('note').textContent=note;
  $('uri').textContent=lastURI;
  $('qr').innerHTML=''; new QRCode($('qr'),{text:lastURI,width:220,height:220});
  $('result').hidden=false; $('status').textContent='';
};

$('copy').onclick=async()=>{await navigator.clipboard.writeText(lastURI);$('status').textContent='Copied ✅'};

$('payDemo').onclick=async()=>{
  if(!payer){$('status').textContent='Create a testnet wallet first (step 1).';return;}
  $('status').textContent='Building + signing testnet transaction…';
  try{
    const dest=$('dest').value.trim();
    // Demo pays from the generated wallet to itself if dest is same, else to dest.
    const account=await server.loadAccount(payer.publicKey());
    const tx=new StellarSdk.TransactionBuilder(account,{fee:StellarSdk.BASE_FEE,networkPassphrase:StellarSdk.Networks.TESTNET})
      .addOperation(StellarSdk.Operation.payment({destination:dest,asset:StellarSdk.Asset.native(),amount:String($('amount').value)}))
      .addMemo(StellarSdk.Memo.text(lastMemo)).setTimeout(60).build();
    tx.sign(payer);
    const res=await server.submitTransaction(tx);
    $('status').innerHTML=`Paid ✅ Tx hash: ${res.hash}<br><a style="color:#9db4ff" href="https://stellar.expert/explorer/testnet/tx/${res.hash}" target="_blank">View on Stellar Expert (testnet)</a><br>New balance: ${await balance(payer.publicKey())} XLM`;
  }catch(e){$('status').textContent='Error: '+(e.response?.data?.extras?.result_codes?.transaction||e.message)}
};
