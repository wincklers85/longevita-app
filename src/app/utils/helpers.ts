import { z } from 'zod'


export const Sex = z.enum(['male','female','other'])
export const Mode = z.enum(['simple','advanced'])


export const PersonalDataSchema = z.object({
mode: Mode,
sex: Sex,
age: z.number().int().min(12).max(110),
heightCm: z.number().min(80).max(250),
weightKg: z.number().min(25).max(400),
})


export const LifestyleSchema = z.object({
activityLevel: z.enum(['sedentary','light','moderate','high']),
jobType: z.enum(['office','driver','manual','mixed','home_family']).default('home_family'),
smoker: z.boolean().default(false),
alcohol: z.enum(['none','low','moderate','high']).default('low'),
})


export const FemaleHealthSchema = z.object({
pregnant: z.boolean().default(false),
miscarriages: z.number().int().min(0).default(0),
assistedMiscarriages: z.number().int().min(0).default(0),
})


export const BloodworkSchema = z.object({
hb: z.number().optional(),
hdl: z.number().optional(),
ldl: z.number().optional(),
tg: z.number().optional(),
hba1c: z.number().optional(),
vitd: z.number().optional(),
})