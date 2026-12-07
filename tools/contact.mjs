const H="https://eu-api.wati.io/api/ext/v3", hdr={Authorization:"Bearer proxy-injected"};
const r=await fetch(`${H}/contacts/${process.argv[2]}`,{headers:hdr}); const t=await r.text(); console.log(r.status, t.slice(0,800));
