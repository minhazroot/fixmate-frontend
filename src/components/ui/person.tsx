import type {User} from '@/lib/data';
export function Person({user,name}:{user?:User;name?:string}){const label=user?.name||name||'User';return <span className="person">{user?.image?<img className="avatar" src={user.image} alt="" />:<span className="avatar initials" aria-hidden="true">{label.split(' ').map(s=>s[0]).slice(0,2).join('')}</span>}<span>{label}</span></span>}
