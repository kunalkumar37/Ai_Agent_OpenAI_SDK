import 'dotenv/config';
import {Agent, run} from '@openai/agents';

const location ='india';

const helloAgent=new Agent({
    name:"hello agent",
    instructions: function(){
        if(location==='us'){
            return 'Always say namaste and the you are an agent that always says hello with users name';

        }
        else{
            return 'That just talk to the user';
        }
    }
   

});

run(helloAgent,'Hey there, my name is kunal kumar').then((result)=>{
    console.log(result.finalOutput);
});

