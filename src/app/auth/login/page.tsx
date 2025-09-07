"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { auth } from "../../../lib/firebase";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";

type Input = {
    email: string;
    password: string;
 };

const Login = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

  const { 
    register, 
    handleSubmit ,
    formState: { errors } ,
} = useForm<Input>();

const onSubmit: SubmitHandler<Input> = async (data) => {
    setIsLoading(true);
    try {
        await signInWithEmailAndPassword(auth, data.email, data.password);
        router.push("/");
    } 
    
    catch (error: unknown) {
        console.error(error);
        const firebaseError = error as { code?: string };
        if (firebaseError.code === "auth/user-not-found" || firebaseError.code === "auth/wrong-password") {
            alert("そのようなユーザーは存在しません。");
        } else {
            alert("ログインに失敗しました。もう一度お試しください。");
        }
    } finally {
        setIsLoading(false);
    }
};

return (
    <div className="h-screen flex flex-col items-center justify-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-lg shadow-md w-96"
        >
            <h1 className="mb-4 text-2xl text-gray-700 font-medium">ログイン</h1>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-600">
                    Email
                </label>
                <input
                  {...register("email", {
                         required: "メールアドレスは必須項目です。",
                            pattern: { 
                              value: 
                              /^[a-zA-Z0-9_+-]+(.[a-zA-Z0-9_+-]+)*@([a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.)+[a-zA-Z]{2,}$/,
                               message: "不適切なメールアドレスです。",
                            } ,
                })}
                  type="text" 
                  className="mt-1 border-2 rounded-md w-full p-2" 
                />
                {errors.email &&( 
                  <span className="text-red-600 text-sm">{errors.email.message}</span>
                  )}
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-600">
                    Password
                </label>
                <input 
                 type="password"
                 {...register("password", {
                         required: "パスワードは必須項目です。",
                            minLength: { 
                            value: 6, 
                            message: "パスワードは6文字以上で入力してください。" 
                        },  
                 })}
                className="mt-1 border-2 rounded-md w-full p-2" 
                />
                {errors.password &&( 
                  <span className="text-red-600 text-sm">
                    {errors.password.message}
                  </span>
                  )}
            </div>

            <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                  {isLoading ? "登録中..." : "ログイン"}
                </button>
            </div>

            <div className="mt-4">
                <span className="text-gray-600 text-sm">
                  初めてのご利用の方はこちら
                </span>
                <Link
                    href="/auth/register"
                    className="text-blue-500 text-sm font-bold ml-1 hover:text-blue-700"
                >
                  新規登録ページへ
                </Link>
            </div>    
        </form>
    </div>
    );
};  

export default Login;