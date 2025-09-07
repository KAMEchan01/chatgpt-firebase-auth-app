"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { auth } from "../../../lib/firebase";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";

type Input = {
    email: string;
    password: string;
 };

const Register = () => {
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
        await createUserWithEmailAndPassword(auth, data.email, data.password);
        alert("登録が完了しました。");
        router.push("/auth/login");
    } 
    
    catch (error: unknown) {
        console.error(error);
        const firebaseError = error as { code?: string };
        if (firebaseError.code === "auth/email-already-in-use") {
            alert("このメールアドレスは既に使用されています。");
        } else if (firebaseError.code === "auth/weak-password") {
            alert("パスワードが弱すぎます。");
        } else if (firebaseError.code === "auth/invalid-email") {
            alert("無効なメールアドレスです。");
        } else {
            alert("登録に失敗しました。もう一度お試しください。");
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
            <h1 className="mb-4 text-2xl text-gray-700 font-medium">新規登録</h1>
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
                            minLength: { value: 6, 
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
                  {isLoading ? "登録中..." : "新規登録"}
                </button>
            </div>
            <div className="mt-4">
                <span className="text-gray-600 text-sm">
                  既にアカウントをお持ちですか？
                </span>
                <Link
                    href="/auth/login"
                    className="text-blue-500 text-sm font-bold ml-1 hover:text-blue-700">
                  ログインページへ
                </Link>
            </div>
        </form>
    </div>
    );
};  

export default Register;