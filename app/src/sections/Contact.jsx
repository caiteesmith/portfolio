import { useRef, useState } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { Send, Mail, Linkedin, FileText } from "lucide-react";
import Magnetic from "@/components/fun/Magnetic";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import burst from "@/utils/burst";

export default function Contact(){
  const [sending,setSending]=useState(false);
  const [sent,setSent]=useState(false);
  const formRef=useRef(null);

  const submitContact=async(e)=>{
    e.preventDefault(); if(sending) return;
    const payload=new URLSearchParams(new FormData(e.currentTarget)).toString();
    try{
      setSending(true);
      const form=e.currentTarget;
      const res=await fetch("/",{ method:"POST", headers:{ "Content-Type":"application/x-www-form-urlencoded" }, body:payload });
      if(!res.ok) throw new Error(`Form submit failed: ${res.status}`);
      setSent(true); burst(formRef.current?.querySelector("button[type='submit']"));
      form.reset();
    }catch{ alert("Something went wrong. You can also email me at caiteecodes@gmail.com."); } finally{ setSending(false); }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Let's build something!</CardTitle>
        <CardDescription>
          Open to new opportunities in full-stack and backend engineering: C#/.NET, Azure, and Kubernetes,
          with Vue, React, or Angular on the front end. Email or LinkedIn is the fastest way to reach me.
        </CardDescription>
        <div className="mt-4 flex flex-wrap gap-2">
          <Magnetic><Button asChild size="sm" variant="primaryPink"><a href="mailto:caiteecodes@gmail.com"><Mail className="h-4 w-4 mr-2" />Email me</a></Button></Magnetic>
          <Button asChild size="sm" variant="outline"><a href="https://www.linkedin.com/in/caiteesmith/" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4 mr-2" />LinkedIn</a></Button>
          <Button asChild size="sm" variant="outline"><a href="docs/Resume-Caitlyn-Smith-nocontact.pdf" target="_blank" rel="noreferrer"><FileText className="h-4 w-4 mr-2" />Resumé</a></Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 mb-3">Or send a message here:</p>
        <form ref={formRef} onSubmit={submitContact} name="contact" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="contact" />
          <p hidden><label>Leave this empty: <input name="bot-field" /></label></p>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label htmlFor="name" className="text-sm">Your Name</label><Input id="name" name="name" required placeholder="Jane Dev" /></div>
            <div><label htmlFor="email" className="text-sm">Email</label><Input id="email" name="email" type="email" required placeholder="you@domain.com" /></div>
          </div>
          <div className="mt-3"><label htmlFor="message" className="text-sm">Message</label><Textarea id="message" name="message" required placeholder="What are we building?" rows={6} /></div>
          <div className="flex items-center gap-3 mt-4">
            <Button variant="primaryPink" type="submit" disabled={sending}>{sending ? "Sending…" : (<><Send className="h-4 w-4 mr-2" />Submit</>)}</Button>
            {sent && <span className="text-sm text-green-600 dark:text-green-400">Thank you! I'll reply soon.</span>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}