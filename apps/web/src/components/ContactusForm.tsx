'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Turnstile } from '@marsidev/react-turnstile'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from './ui/textarea'
import { toast } from 'sonner'

const formSchema = z.object({
  firstName: z.string().min(1, {
    message: 'First Name must be at least 1 characters.',
  }),
  lastName: z.string().min(1, {
    message: 'Last Name must be at least 1 characters.',
  }),
  email: z.string().email(),
  phone: z
    .string()
    .regex(/^(\+?\d{1,3})?[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/, {
      message: 'Invalid phone number',
    }),
  message: z.string().min(10, {
    message: 'Please Elaborate the Message',
  }),
})

function ContactusForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      fetch(`${process.env.NEXT_PUBLIC_URL}/api/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phone: values.phone,
          message: values.message,
        }),
      })
        .then((response) => {
          console.log(response.status)
          if (response.status === 201) {
            return response.json() // Proceed only if status is 201
          }
        })
        .then(() => {
          toast.success('Appointment submitted successfully!')
          form.reset()
        })
    } catch (e) {
      console.log(e)
    }
  }

  return (
    <div className='w-full p-8 md:py-12 bg-white flex items-center justify-center rounded-2xl  '>
      <div className='w-full md:px-16'>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='grid grid-cols-1 md:grid-cols-2 md:gap-x-10 gap-y-2'
          >
            <div className='col-span-1'>
              <FormField
                control={form.control}
                name='firstName'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-md font-semibold'>
                      First Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Your First Name'
                        {...field}
                        className='h-14'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className='col-span-2 md:col-span-1'>
              <FormField
                control={form.control}
                name='lastName'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-md font-semibold'>
                      Last Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Your Last Name'
                        {...field}
                        className='h-14'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className='col-span-2 md:col-span-2'>
              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-md font-semibold'>
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Your Email'
                        {...field}
                        className='h-14'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className='col-span-2'>
              <FormField
                control={form.control}
                name='phone'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-md font-semibold'>
                      Phone
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Your Phone Number'
                        {...field}
                        className='h-14'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className='col-span-2'>
              <FormField
                control={form.control}
                name='message'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-md font-semibold'>
                      Message
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder='Your Message'
                        {...field}
                        rows={6}
                        className='resize-none'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Turnstile siteKey='0x4AAAAAAA4qlzDPY34HXpW0' />
            <div className='col-span-2 flex justify-center'>
              <Button
                className='text-white p-2 w-full rounded-md bg-[#F97316] h-[52px] text-[18px] hover:bg-orange-400'
                type='submit'
              >
                Send message
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default ContactusForm
