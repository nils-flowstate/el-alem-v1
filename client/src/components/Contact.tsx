import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function Contact() {
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    console.log("Form Submitted:", data);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Anfrage gesendet",
        description: "Vielen Dank für Ihre Nachricht. Wir melden uns in Kürze.",
      });
      reset();
    }, 1000);
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-3xl mx-auto" id="contact">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif mb-4">Kontakt</h2>
        <p className="text-gray-500 font-light">
          Für Preise, Kooperationen oder einen Atelierbesuch.
        </p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit(onSubmit)} 
        className="space-y-8"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500">Name</label>
            <input 
              {...register("name", { required: true })}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
              placeholder="Ihr Name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500">E-Mail</label>
            <input 
              {...register("email", { required: true })}
              type="email"
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
              placeholder="ihre@email.de"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gray-500">Betreff</label>
          <select 
            {...register("reason")}
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent rounded-none appearance-none"
          >
            <option value="price">Preisanfrage</option>
            <option value="collab">Kooperation</option>
            <option value="visit">Atelierbesuch</option>
            <option value="other">Sonstiges</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gray-500">Nachricht</label>
          <textarea 
            {...register("message", { required: true })}
            rows={5}
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent resize-none"
            placeholder="Ihre Nachricht..."
          />
        </div>

        {/* Honeypot */}
        <input type="checkbox" className="hidden" {...register("botcheck")} />

        <div className="flex justify-center pt-8">
          <button 
            type="submit"
            className="px-12 py-4 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors duration-300"
          >
            Absenden
          </button>
        </div>
      </motion.form>
    </section>
  );
}
