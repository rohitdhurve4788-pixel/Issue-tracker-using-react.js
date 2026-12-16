import React, { useEffect, useState } from "react";
import { Pencil, Trash, Search, Circle, Clock, NotepadText, CircleCheck, User,CirclePlus  } from "lucide-react";
import { useRef } from "react";

const Issue = () => {


  let timers = useRef([{}])


  const [issuetitle, setissuetitle] = useState("");
  const [issuedesc, setissuedesc] = useState("");
  const [priyo, setpriyo] = useState("");
  const [editidx, seteditid] = useState(null);
  const [inpupsearch, setinputsearch] = useState('')

  const [issues, setissues] = useState(()=>{
    let savedata=localStorage.getItem('issuedata')
    if(savedata){
      try {
         return JSON.parse(savedata)
      } catch (error) {
        console.warn('An Error Accored',error)
        return []
      }
    }
    return []
  });
  useEffect(()=>{
    localStorage.setItem('issuedata',JSON.stringify(issues))
  },[issues])



  useEffect(()=>{
    issues.forEach((issue) => {
      
      
      
      
      
      let elapsed = Date.now() - issue.createdAt;
      
      const progressRemain = 10000 - elapsed;
      const completeRemain = 18000 - elapsed;
      console.log("Elapsed:", elapsed);
    console.log("Current status:", issue.status);

  if (elapsed >= 10000 && elapsed < 18000) {

    setissues((prev) =>
      prev.map((e) =>
        e.id === issue.id
          ? { ...e, status: 'In Progress'}
          : e
      )
    );


    setTimeout(() => {
      setissues((prev) =>
        prev.map((e) =>
          e.id === issue.id
            ? { ...e, status: 'Completed'}
            : e
        )
      );
    }, completeRemain);

  } else if (elapsed >= 10000) {

    
    setissues((prev) =>
      prev.map((e) =>
        e.id === issue.id
          ? { ...e, status: 'Completed' }
          : e
      )
    );

  } else {

  
    setTimeout(() => {
      setissues((prev) =>
        prev.map((e) =>
          e.id === issue.id
            ? { ...e, status: 'In Progress' }
            : e
        )
      );
    }, progressRemain);

    
    setTimeout(() => {
      setissues((prev) =>
        prev.map((e) =>
          e.id === issue.id
            ? { ...e, status: 'Completed' }
            : e
        )
      );
    }, completeRemain);
  }
});



    

},[])


  const addissue = () => {
    let newid = Date.now()
    let createdAt = Date.now();
    // setissues([...issues,{id:Date.now(),title:issuetitle,description:issuedesc,priority:priyo}])
    let tittle = issuetitle.trim();

    

    if (tittle === "" || priyo === '') {
      alert("title or Priority cannot be empty");
      return;
    }
    if (editidx === null) {

      setissues([
        ...issues,
        {
          id: newid,
          title: tittle,
          description: issuedesc,
          priority: priyo,
          status: "Open",
          createdAt:createdAt
        },
      ]);
      setissuetitle("");
      setissuedesc("");
    }

    else {
      let update = issues.map((e) => {
        if (e.id === editidx) {
          return {
            ...e,
            title: issuetitle,
            description: issuedesc,
            priority: priyo,
            status: "Open",

          };
        }
        return e
      });
      setissues(update)
      seteditid(null)
        setissuetitle("");
      setissuedesc("");
      setpriyo("");
    }



    const timerid = setTimeout(() => {
      setissues((prev) => {
        return prev.map((e) => {
          if (e.id == newid) {
            return { ...e, status:  "In Progress"}
          } else
            return e
        })
      })
    }, 6000);
    const neww = setTimeout(() => {
      setissues((prev) => {
        return prev.map((e) => {
          if (e.id == newid) {
            return { ...e, status: "Completed" }
          } else
            return e
        })
      })
    }, 10000);
  timers.current[newid] = {
  progress: timerid,
  completed: neww
};
  };

  const deleter = (index) => {
    let setter = issues.filter((elem) => elem.id !== index);
    setissues(setter);
  };

  const editissue = (index) => {
    let edit = issues.find((e) => e.id == index);
    setissuetitle(edit.title);
    setissuedesc(edit.description);
    setpriyo(edit.priority);
    seteditid(index)
    // seteditid(null)
    clearTimeout(timers.current[index]);
    delete (timers.current[index])
    // useRef(null)
  };

  const issuefinder = () => {

    let issuess = issues.filter((issue) => {
      if (inpupsearch.trim() == '') {
        return true
      } else {
        return issue.title.toLocaleLowerCase().includes(inpupsearch.toLocaleLowerCase())
      }
    })
    return issuess
  }

  const opencount=issues.filter((e)=>e.status==='Open').length
  const progresscount=issues.filter((e)=>e.status==='In Progress').length
  const completedcount=issues.filter((e)=>e.status==='Completed').length

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white p-5 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Issue Tracker</h1>
            <p className="text-gray-400 mt-2">
              Manage and track your development issues.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#171a23] border border-gray-800 rounded-lg px-4 py-2 text-sm text-gray-300">
              My Workspace
            </div>
            <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-bold">
              <User />
            </div>
          </div>
        </header>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            ["Total Issues", issues.length, <NotepadText />],
            ["Open", opencount, <Circle />],
            ["In Progress", progresscount, <Clock />],
            ["Completed", completedcount, <CircleCheck />],
          ].map((item) => (
            <div
              key={item[0]}
              className="bg-[#13161e] border border-gray-800 rounded-xl p-5"
            >
              <div className="flex justify-between">
                <p className="text-gray-400 text-sm">{item[0]}</p>
                <span>{item[2]}</span>
              </div>
              <h2 className="text-3xl font-bold mt-3">{item[1]}</h2>
            </div>
          ))}
        </div>

        {/* Add Issue Form */}
        <section className="bg-[#13161e] border border-gray-800 rounded-xl p-5 md:p-7 mb-8">
          <h2 className="text-xl font-semibold mb-6">Create New Issue</h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Issue Title
              </label>
              <input
                type="text"
                placeholder="e.g. Login page not working..."
                value={issuetitle}
                key={'Enter'}
                onChange={(e) => setissuetitle(e.target.value)}
                className="w-full bg-[#0b0d12] border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-violet-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Description
              </label>
              <textarea
                rows="3"
                placeholder="Describe the issue..."
                value={issuedesc}
                onChange={(e) => setissuedesc(e.target.value)}
                className="w-full bg-[#0b0d12] border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-violet-500 resize-none transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Priority
              </label>

              <select
                value={priyo}
                onChange={(e) => setpriyo(e.target.value)}
                className="w-full bg-[#0b0d12] border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              >
                <option value="" disabled>Select Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <button
              onClick={addissue}
              type="button"
              className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-lg font-medium transition cursor-pointer flex gap-1.5"
            >
              <CirclePlus /> Add Issue
            </button>
          </div>
        </section>

        {/* Issue List */}
        <section>
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-5">
            <h2 className="text-xl font-semibold">
              All Issues
              <span className="text-gray-500 text-sm ml-2">
                ({issues.length})
              </span>
            </h2>

            <input
              type="text"
              value={inpupsearch}
              onChange={(e) => setinputsearch(e.target.value)}
              placeholder="Search issues..."
              className="bg-[#13161e] border border-gray-800 rounded-lg px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-3">
            {
              issuefinder().length === 0 ? (
                <p className="col-span-full text-center py-10 px-4 text-gray-400 bg-[#13161e] border border-gray-800 rounded-xl">
                  <span className="text-2xl mb-2 flex items-center justify-center"><Search /></span>
                  <span className="block text-white font-semibold text-lg">
                    No issues found
                  </span>
                  <span className="block text-sm mt-1 text-gray-500">
                    Try searching with a different keyword.
                  </span>
                </p>
              ) : (
                issuefinder().map((issue, idx) => (
                  <div
                    key={idx}
                    className="bg-[#13161e] border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-gray-500 text-xs">{idx+1}</span>
                          <h3 className="font-semibold">{issue.title}</h3>
                        </div>

                        <p className="text-gray-400 text-sm">{issue.description}</p>
                      </div>

                      <div className="flex items-center gap-5 flex-wrap">
                        <span
                          className={`text-xs px-3 py-1.5 rounded-full ${issue.priority === "High"
                            ? "bg-red-500/10 text-red-400"
                            : issue.priority === "Medium"
                              ? "bg-yellow-500/10 text-yellow-400"
                              : "bg-green-500/10 text-green-400"
                            }`}
                        >
                          {issue.priority}
                        </span>

                              <span
  className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-full ${
    issue.status?.trim() === "Completed"
    ? "bg-green-500/10 text-green-400"
    : issue.status?.trim() === "In Progress"
    ? "bg-yellow-500/10 text-yellow-400"
    : issue.status?.trim() === "Open"
    ? "bg-blue-500/10 text-blue-400"
    : "bg-gray-500/10 text-gray-400"
    
  }`}
>
  {issue.status}
  {issue.status?.trim() === "In Progress" && <Clock size={18} />}
  {issue.status?.trim() === "Completed" && <CircleCheck size={18} />}
  {issue.status ?.trim()=== "Open" && <Circle size={18} /> }
</span>
  
                            

                        <button
                          onClick={() => deleter(issue.id)}
                          className="text-red-400 hover:text-red-300 border border-red-500/20 hover:bg-red-700/10 px-3 py-2 rounded-lg text-sm transition flex gap-1 items-center cursor-pointer"
                        >
                          <Trash /> Delete
                        </button>

                        <button
                          onClick={() => editissue(issue.id)}
                          className="text-violet-400 hover:text-white border border-violet-500/30 hover:bg-violet-600 px-4 py-2 rounded-lg text-sm font-medium transition duration-200 flex gap-1 items-center cursor-pointer"
                        >
                          <Pencil /> Edit
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )
            }
          </div>
        </section>

        <footer className="text-center text-gray-600 text-sm mt-12">
          Issue Tracker • Built with React
        </footer>
      </div>
    </div>
  );
};

export default Issue;
