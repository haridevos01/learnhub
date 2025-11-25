import React from "react";
export default class ClassAnalytics extends React.Component{
    state ={loading:true,state:null};


    componentDidMount(){
        setTimeout(()=>
        {
            this.setState({loading:false,stats:{activeStudents:120,lessonsWatched:2340}})
        },400)
    }

    render(){
        const {loading,stats}=this.state;
        if(loading) return <div>Loading analytics...</div>
        return(
            <div className="p-3 bg-white rounded shadow">
             <div>Active students:<string>{stats.activeStudents}</string></div>
             <div>Lessons watched:<string>{stats.lessonsWatched}</string></div>

            </div>
        )
    }
}