import style from "./TeamMember.module.scss";
import { useState, type SubmitEvent } from "react";

const TeamMember = () => {

    type Role = "Manager" | "Member" | "";
    type Member = {id: number , name: string , role: Role};

    const  [name, setName] = useState<string>("") /* نامی که کاربر وارد میکنه*/
    const  [role, setRole] = useState<Role>("")  /* نقش ساده / مدیر*/
    const [teamMember, setTeamMember] = useState<Member[]>([]) /*اطلاعات ورودی از فرم اعضا*/ 
    
    function handleSubmit (e: SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        
        const newMember = {
            id: Date.now(),
            name : name,
            role: role,
        };
        setTeamMember((prev)=>[...prev, newMember])
    }

  return (
    <>
    <section className={style.TeamMember}>
        <div className={style.AddTeamMember}>
            <h2>Add Team Member</h2>
            <form action="" onSubmit={handleSubmit} className={style.Form}>
                <div>
                    <label>Name</label>
                    <input type="text"  placeholder="Enter member name" onChange={(e)=> setName(e.target.value)}/>
                </div>
                <div>
                    <label >Role</label>
                    <select name="role" id="role" required value={role} onChange={(e)=>setRole(e.target.value as Role)}>
                        <option value="">select role</option>
                        <option value="Manager">Manager</option>
                        <option value="Member">Member</option>

                    </select>
                </div>


                <button  id="addBtn" type="submit" >Add Member +</button>
            </form >
        </div>    
            
        
        <div className={style.MemberList}>

            <h2>Member List</h2>

            <table className={style.Table}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                    </tr>
                </thead>
                    
                <tbody>
                    {teamMember.map((member:Member)=>(
                        <tr key={member.id}>
                            <td>{member.name}</td>
                            <td>{member.role}</td>
                        </tr>
                    ))}
                    </tbody>
                    <td></td>
                </table>
        </div>
    </section>
    </>
  )
}

export default TeamMember