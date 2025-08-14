import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { useState } from "react";

const InputsSchema = z.object({
    name: z.string().min(1, { message: "This field is required" }),
    description: z.string().optional(),
});

type Inputs = z.infer<typeof InputsSchema>;

export function App() {
    // const [isValid, setIsValid] = useState(false);
    const [payload, setPayload] = useState<Inputs>({ name: "" });
    const [isPublishable, setIsPublishable] = useState<boolean>(false);

    const form = useForm<Inputs>({
        // mode: "onBlur",
        defaultValues: payload,
        resolver: zodResolver(InputsSchema),
    });

    const handleBlur: SubmitHandler<Inputs> = (attributes, event) => {
        console.log("isValid",form.formState.isValid);
        console.log(attributes);
        console.log(event);

        // if certain criteria are met, set isPublishable to true
        if(form.formState.isValid) setIsPublishable(true);
    };

    const onSubmit: SubmitHandler<Inputs> = (data) => {
        // submit as published
        setPayload(data);
    };

    return (
        <FormProvider {...form}>
            <div className="grid grid-cols-2 gap-4 p-2">
                {/*"handleSubmit" will validate your inputs before invoking "onSubmit" */}
                {/*"handleBlur" will validate your inputs "onBlur" */}
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    onBlur={form.handleSubmit(handleBlur)}
                    className="flex flex-col gap-4"
                > 
                    {/* register your input into the hook by invoking the "register" function */}
                    <Input {...form.register("name", { required: true })} />
                    {/* errors will return when field validation fails  */}
                    {form.formState.errors.name && <span>This field is required</span>}

                    {/* include validation with required or other standard HTML validation rules */}
                    <Input {...form.register("description")} />

                    <Button type="submit" disabled={!isPublishable}>Submit</Button>
                </form>
                <div>
                    <Badge variant={form.formState.isValid ? "secondary" : "destructive"}>{form.formState.isValid ? "isValid" : "not valid"}</Badge>
                    <Badge variant={isPublishable ? "default" : "destructive"}>{isPublishable ? "isPublishable" : "not publishable"}</Badge>    
                    <pre>{JSON.stringify(payload, null, 4)}</pre>
                </div>
            </div>
        </FormProvider>
    );
}
