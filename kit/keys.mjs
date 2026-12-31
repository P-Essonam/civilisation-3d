// API keys: environment variable, or else the .env of the project or of a parent folder
import fs from 'fs';import path from 'path';
export const key=n=>{if(process.env[n])return process.env[n];for(let d=process.cwd();;d=path.dirname(d)){const f=path.join(d,'.env');if(fs.existsSync(f)){const v=fs.readFileSync(f,'utf8').match(new RegExp('^\\s*(?:export\\s+)?'+n+'\\s*=\\s*["\']?([^"\'\\r\\n]+)','m'))?.[1].trim();if(v)return v}if(d===path.dirname(d))throw Error(`key ${n} is missing: put it in .env, or run "node --env-file=<path of the .env> ..."`)}};
