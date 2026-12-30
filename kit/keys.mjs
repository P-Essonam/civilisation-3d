// Cles API : variable d'environnement, sinon .env du projet ou d'un dossier parent
import fs from 'fs';import path from 'path';
export const key=n=>{if(process.env[n])return process.env[n];for(let d=process.cwd();;d=path.dirname(d)){const f=path.join(d,'.env');if(fs.existsSync(f)){const v=fs.readFileSync(f,'utf8').match(new RegExp('^\\s*(?:export\\s+)?'+n+'\\s*=\\s*["\']?([^"\'\\r\\n]+)','m'))?.[1].trim();if(v)return v}if(d===path.dirname(d))throw Error(`cle ${n} absente : la mettre dans .env, ou lancer "node --env-file=<chemin du .env> ..."`)}};
