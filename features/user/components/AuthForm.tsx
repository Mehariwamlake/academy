import React from 'react'
import { DefaultValues, Form, useForm, UseFormReturn, SubmitHandler, FieldValues, Path } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signInSchema } from '../validations';
import {  z, ZodType } from 'zod';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from 'react-day-picker';
import { Input } from '@/components/ui/input';
import { FIELD_NAMES, FIELD_TYPES } from '../constant';

interface Props<T extends FieldValues> {
  schema: ZodType<T>;
  defaultValues: T;
  onSubmit: (data: T) => Promise<{ success: boolean; error?: string }>;
  type: "SIGN_IN" | "SIGN_UP";

}
const AuthForm = <T extends FieldValues>({ type, schema, defaultValues, onSubmit }: Props<T>) => {
  const isSignIn = type === "SIGN_IN";
  const form: UseFormReturn<T> = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<T>

  });

  const HandleSubmit: SubmitHandler<T> = async (data) => {

  };

  return (

    <>
      <h1>
        {isSignIn ? 'welcome' : 'create Account'}
      </h1>

      <p>

        {isSignIn ? 'Hello this is home' : "not"}

      </p>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(HandleSubmit)}
          className="flex gap-6 flex-col"

        >
          {Object.keys(defaultValues).map((field) => (
            <FormField
              key = {field}
              control={form.control}
              name= {field as Path<T>}

              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {FIELD_NAMES[field.name as keyof typeof FIELD_NAMES]}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      required
                      type ={
                        FIELD_TYPES[field.name as keyof typeof FIELD_TYPES]
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}

          

          <div className="self-end">
            <Button type="submit">
            {isSignIn ? 'Sign in': 'Sign up'}
            </Button>
          </div>

        </form>
      </Form>
      <div>{type}</div>
    </>


  )

}

export default AuthForm

